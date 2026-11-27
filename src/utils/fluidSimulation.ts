// WebGL Fluid Simulation (MIT, adapted from Pavel Dobryakov)
// Tuned for AuraLab.Design Services hero: oily ink-in-water cyan→blue→violet→magenta swirl,
// load burst, perpetual orbiting auto-cursor, off-screen pause, and safe WebGL fallback.

interface PointerState {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  down: boolean;
  moved: boolean;
  everMoved?: boolean;
  color: [number, number, number] | { r: number; g: number; b: number };
}

interface FBO {
  texture: WebGLTexture | null;
  fbo: WebGLFramebuffer | null;
  width: number;
  height: number;
  attach: (id: number) => number;
}

interface DoubleFBO {
  read: FBO;
  write: FBO;
  swap: () => void;
}

export interface FluidController {
  destroy: () => void;
  driveScroll: (progress: number, delta: number) => void;
}

export interface FluidOptions {
  mode?: 'ambient' | 'scroll';
}

export function mountFluidSimulation(canvas: HTMLCanvasElement): () => void {
  return mountFluidController(canvas, { mode: 'ambient' }).destroy;
}

export function mountFluidController(
  canvas: HTMLCanvasElement,
  options: FluidOptions = {}
): FluidController {
  const mode = options.mode ?? 'ambient';
  const noop: FluidController = { destroy: () => {}, driveScroll: () => {} };
  const isMobileDevice = /Mobi|Android/i.test(navigator.userAgent);

  canvas.width = canvas.clientWidth || window.innerWidth;
  canvas.height = canvas.clientHeight || window.innerHeight;

  const config = {
    SIM_RESOLUTION: isMobileDevice ? 128 : 200,
    DYE_RESOLUTION: isMobileDevice ? 384 : 512,
    DENSITY_DISSIPATION: 0.958,
    VELOCITY_DISSIPATION: 0.96,
    PRESSURE_DISSIPATION: 0.8,
    PRESSURE_ITERATIONS: 20,
    CURL: 42,
    SPLAT_RADIUS: 0.22,
    SHADING: !isMobileDevice,
    COLORFUL: true,
    PAUSED: false,
    BACK_COLOR: { r: 4, g: 5, b: 12 },
    TRANSPARENT: false,
  };

  const pointers: PointerState[] = [
    {
      id: -1,
      x: 0,
      y: 0,
      dx: 0,
      dy: 0,
      down: false,
      moved: false,
      color: [30, 0, 300],
    },
  ];
  const splatStack: number[] = [];

  const params: WebGLContextAttributes = {
    alpha: true,
    depth: false,
    stencil: false,
    antialias: false,
    preserveDrawingBuffer: false,
  };

  let gl = canvas.getContext('webgl2', params) as WebGL2RenderingContext | WebGLRenderingContext | null;
  const isWebGL2 = !!(typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext);
  if (!gl) {
    gl =
      (canvas.getContext('webgl', params) as WebGLRenderingContext | null) ||
      (canvas.getContext('experimental-webgl', params) as WebGLRenderingContext | null);
  }
  if (!gl) {
    return noop;
  }

  let halfFloatExt: OES_texture_half_float | null = null;
  let supportLinearFiltering: unknown = null;

  if (isWebGL2) {
    gl.getExtension('EXT_color_buffer_float');
    supportLinearFiltering = gl.getExtension('OES_texture_float_linear');
  } else {
    halfFloatExt = gl.getExtension('OES_texture_half_float');
    supportLinearFiltering = gl.getExtension('OES_texture_half_float_linear');
  }

  const halfFloatTexType = isWebGL2
    ? (gl as WebGL2RenderingContext).HALF_FLOAT
    : halfFloatExt
    ? halfFloatExt.HALF_FLOAT_OES
    : gl.UNSIGNED_BYTE;

  if (!supportLinearFiltering) {
    config.SHADING = false;
  }

  gl.clearColor(0.0, 0.0, 0.0, 1.0);

  function supportRenderTextureFormat(
    ctx: WebGLRenderingContext,
    internalFormat: number,
    format: number,
    type: number
  ): boolean {
    const texture = ctx.createTexture();
    ctx.bindTexture(ctx.TEXTURE_2D, texture);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MIN_FILTER, ctx.NEAREST);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MAG_FILTER, ctx.NEAREST);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_S, ctx.CLAMP_TO_EDGE);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_T, ctx.CLAMP_TO_EDGE);
    ctx.texImage2D(ctx.TEXTURE_2D, 0, internalFormat, 4, 4, 0, format, type, null);

    const fbo = ctx.createFramebuffer();
    ctx.bindFramebuffer(ctx.FRAMEBUFFER, fbo);
    ctx.framebufferTexture2D(ctx.FRAMEBUFFER, ctx.COLOR_ATTACHMENT0, ctx.TEXTURE_2D, texture, 0);

    const status = ctx.checkFramebufferStatus(ctx.FRAMEBUFFER);
    ctx.deleteTexture(texture);
    ctx.deleteFramebuffer(fbo);
    return status === ctx.FRAMEBUFFER_COMPLETE;
  }

  function getSupportedFormat(
    ctx: WebGLRenderingContext,
    internalFormat: number,
    format: number,
    type: number
  ): { internalFormat: number; format: number } | null {
    if (!supportRenderTextureFormat(ctx, internalFormat, format, type)) {
      if (isWebGL2) {
        const gl2 = ctx as WebGL2RenderingContext;
        if (internalFormat === gl2.R16F) {
          return getSupportedFormat(ctx, gl2.RG16F, gl2.RG, type);
        }
        if (internalFormat === gl2.RG16F) {
          return getSupportedFormat(ctx, gl2.RGBA16F, gl2.RGBA, type);
        }
      }
      return null;
    }
    return { internalFormat, format };
  }

  let formatRGBA: { internalFormat: number; format: number } | null;
  let formatRG: { internalFormat: number; format: number } | null;
  let formatR: { internalFormat: number; format: number } | null;

  if (isWebGL2) {
    const gl2 = gl as WebGL2RenderingContext;
    formatRGBA = getSupportedFormat(gl2, gl2.RGBA16F, gl2.RGBA, halfFloatTexType);
    formatRG = getSupportedFormat(gl2, gl2.RG16F, gl2.RG, halfFloatTexType);
    formatR = getSupportedFormat(gl2, gl2.R16F, gl2.RED, halfFloatTexType);
  } else {
    formatRGBA = getSupportedFormat(gl, gl.RGBA, gl.RGBA, halfFloatTexType);
    formatRG = getSupportedFormat(gl, gl.RGBA, gl.RGBA, halfFloatTexType);
    formatR = getSupportedFormat(gl, gl.RGBA, gl.RGBA, halfFloatTexType);
  }

  if (!formatRGBA || !formatRG || !formatR) {
    return noop;
  }

  const ctx = gl;

  class GLProgram {
    uniforms: Record<string, WebGLUniformLocation | null> = {};
    program: WebGLProgram;

    constructor(vertexShader: WebGLShader, fragmentShader: WebGLShader) {
      const prog = ctx.createProgram();
      if (!prog) throw new Error('Unable to create WebGL program');
      this.program = prog;
      ctx.attachShader(this.program, vertexShader);
      ctx.attachShader(this.program, fragmentShader);
      ctx.linkProgram(this.program);

      if (!ctx.getProgramParameter(this.program, ctx.LINK_STATUS)) {
        throw new Error(ctx.getProgramInfoLog(this.program) || 'Program link failed');
      }

      const uniformCount = ctx.getProgramParameter(this.program, ctx.ACTIVE_UNIFORMS);
      for (let i = 0; i < uniformCount; i++) {
        const info = ctx.getActiveUniform(this.program, i);
        if (info) {
          this.uniforms[info.name] = ctx.getUniformLocation(this.program, info.name);
        }
      }
    }

    bind() {
      ctx.useProgram(this.program);
    }
  }

  function compileShader(type: number, source: string): WebGLShader {
    const shader = ctx.createShader(type);
    if (!shader) throw new Error('Unable to create shader');
    ctx.shaderSource(shader, source);
    ctx.compileShader(shader);
    if (!ctx.getShaderParameter(shader, ctx.COMPILE_STATUS)) {
      throw new Error(ctx.getShaderInfoLog(shader) || 'Shader compile failed');
    }
    return shader;
  }

  let baseVertexShader: WebGLShader;
  let clearShader: WebGLShader;
  let colorShader: WebGLShader;
  let displayShader: WebGLShader;
  let displayShadingShader: WebGLShader;
  let splatShader: WebGLShader;
  let advectionShader: WebGLShader;
  let advectionManualShader: WebGLShader;
  let divergenceShader: WebGLShader;
  let curlShader: WebGLShader;
  let vorticityShader: WebGLShader;
  let pressureShader: WebGLShader;
  let gradientSubtractShader: WebGLShader;

  try {
    baseVertexShader = compileShader(
      ctx.VERTEX_SHADER,
      `
        precision highp float;
        attribute vec2 aPosition;
        varying vec2 vUv;
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform vec2 texelSize;
        void main () {
            vUv = aPosition * 0.5 + 0.5;
            vL = vUv - vec2(texelSize.x, 0.0);
            vR = vUv + vec2(texelSize.x, 0.0);
            vT = vUv + vec2(0.0, texelSize.y);
            vB = vUv - vec2(0.0, texelSize.y);
            gl_Position = vec4(aPosition, 0.0, 1.0);
        }
      `
    );

    clearShader = compileShader(
      ctx.FRAGMENT_SHADER,
      `
        precision mediump float;
        precision mediump sampler2D;
        varying highp vec2 vUv;
        uniform sampler2D uTexture;
        uniform float value;
        void main () {
            gl_FragColor = value * texture2D(uTexture, vUv);
        }
      `
    );

    colorShader = compileShader(
      ctx.FRAGMENT_SHADER,
      `
        precision mediump float;
        uniform vec4 color;
        void main () {
            gl_FragColor = color;
        }
      `
    );

    displayShader = compileShader(
      ctx.FRAGMENT_SHADER,
      `
        precision highp float;
        precision highp sampler2D;
        varying vec2 vUv;
        uniform sampler2D uTexture;
        void main () {
            vec3 C = texture2D(uTexture, vUv).rgb;
            float a = max(C.r, max(C.g, C.b));
            gl_FragColor = vec4(C, a);
        }
      `
    );

    displayShadingShader = compileShader(
      ctx.FRAGMENT_SHADER,
      `
        precision highp float;
        precision highp sampler2D;
        varying vec2 vUv;
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform sampler2D uTexture;
        uniform vec2 texelSize;
        void main () {
            vec3 L = texture2D(uTexture, vL).rgb;
            vec3 R = texture2D(uTexture, vR).rgb;
            vec3 T = texture2D(uTexture, vT).rgb;
            vec3 B = texture2D(uTexture, vB).rgb;
            vec3 C = texture2D(uTexture, vUv).rgb;
            float dx = length(R) - length(L);
            float dy = length(T) - length(B);
            vec3 n = normalize(vec3(dx, dy, length(texelSize)));
            vec3 l = vec3(0.0, 0.0, 1.0);
            float diffuse = clamp(dot(n, l) + 0.7, 0.7, 1.0);
            C.rgb *= diffuse;
            float a = max(C.r, max(C.g, C.b));
            gl_FragColor = vec4(C, a);
        }
      `
    );

    splatShader = compileShader(
      ctx.FRAGMENT_SHADER,
      `
        precision highp float;
        precision highp sampler2D;
        varying vec2 vUv;
        uniform sampler2D uTarget;
        uniform float aspectRatio;
        uniform vec3 color;
        uniform vec2 point;
        uniform float radius;
        void main () {
            vec2 p = vUv - point.xy;
            p.x *= aspectRatio;
            vec3 splat = exp(-dot(p, p) / radius) * color;
            vec3 base = texture2D(uTarget, vUv).xyz;
            gl_FragColor = vec4(base + splat, 1.0);
        }
      `
    );

    advectionManualShader = compileShader(
      ctx.FRAGMENT_SHADER,
      `
        precision highp float;
        precision highp sampler2D;
        varying vec2 vUv;
        uniform sampler2D uVelocity;
        uniform sampler2D uSource;
        uniform vec2 texelSize;
        uniform vec2 dyeTexelSize;
        uniform float dt;
        uniform float dissipation;
        vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
            vec2 st = uv / tsize - 0.5;
            vec2 iuv = floor(st);
            vec2 fuv = fract(st);
            vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
            vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
            vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
            vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
            return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
        }
        void main () {
            vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
            gl_FragColor = dissipation * bilerp(uSource, coord, dyeTexelSize);
            gl_FragColor.a = 1.0;
        }
      `
    );

    advectionShader = compileShader(
      ctx.FRAGMENT_SHADER,
      `
        precision highp float;
        precision highp sampler2D;
        varying vec2 vUv;
        uniform sampler2D uVelocity;
        uniform sampler2D uSource;
        uniform vec2 texelSize;
        uniform float dt;
        uniform float dissipation;
        void main () {
            vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
            gl_FragColor = dissipation * texture2D(uSource, coord);
            gl_FragColor.a = 1.0;
        }
      `
    );

    divergenceShader = compileShader(
      ctx.FRAGMENT_SHADER,
      `
        precision mediump float;
        precision mediump sampler2D;
        varying highp vec2 vUv;
        varying highp vec2 vL;
        varying highp vec2 vR;
        varying highp vec2 vT;
        varying highp vec2 vB;
        uniform sampler2D uVelocity;
        void main () {
            float L = texture2D(uVelocity, vL).x;
            float R = texture2D(uVelocity, vR).x;
            float T = texture2D(uVelocity, vT).y;
            float B = texture2D(uVelocity, vB).y;
            vec2 C = texture2D(uVelocity, vUv).xy;
            if (vL.x < 0.0) { L = -C.x; }
            if (vR.x > 1.0) { R = -C.x; }
            if (vT.y > 1.0) { T = -C.y; }
            if (vB.y < 0.0) { B = -C.y; }
            float div = 0.5 * (R - L + T - B);
            gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
        }
      `
    );

    curlShader = compileShader(
      ctx.FRAGMENT_SHADER,
      `
        precision mediump float;
        precision mediump sampler2D;
        varying highp vec2 vUv;
        varying highp vec2 vL;
        varying highp vec2 vR;
        varying highp vec2 vT;
        varying highp vec2 vB;
        uniform sampler2D uVelocity;
        void main () {
            float L = texture2D(uVelocity, vL).y;
            float R = texture2D(uVelocity, vR).y;
            float T = texture2D(uVelocity, vT).x;
            float B = texture2D(uVelocity, vB).x;
            float vorticity = R - L - T + B;
            gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
        }
      `
    );

    vorticityShader = compileShader(
      ctx.FRAGMENT_SHADER,
      `
        precision highp float;
        precision highp sampler2D;
        varying vec2 vUv;
        varying vec2 vL;
        varying vec2 vR;
        varying vec2 vT;
        varying vec2 vB;
        uniform sampler2D uVelocity;
        uniform sampler2D uCurl;
        uniform float curl;
        uniform float dt;
        void main () {
            float L = texture2D(uCurl, vL).x;
            float R = texture2D(uCurl, vR).x;
            float T = texture2D(uCurl, vT).x;
            float B = texture2D(uCurl, vB).x;
            float C = texture2D(uCurl, vUv).x;
            vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
            force /= length(force) + 0.0001;
            force *= curl * C;
            force.y *= -1.0;
            vec2 vel = texture2D(uVelocity, vUv).xy;
            gl_FragColor = vec4(vel + force * dt, 0.0, 1.0);
        }
      `
    );

    pressureShader = compileShader(
      ctx.FRAGMENT_SHADER,
      `
        precision mediump float;
        precision mediump sampler2D;
        varying highp vec2 vUv;
        varying highp vec2 vL;
        varying highp vec2 vR;
        varying highp vec2 vT;
        varying highp vec2 vB;
        uniform sampler2D uPressure;
        uniform sampler2D uDivergence;
        vec2 boundary (vec2 uv) { return uv; }
        void main () {
            float L = texture2D(uPressure, boundary(vL)).x;
            float R = texture2D(uPressure, boundary(vR)).x;
            float T = texture2D(uPressure, boundary(vT)).x;
            float B = texture2D(uPressure, boundary(vB)).x;
            float C = texture2D(uPressure, vUv).x;
            float divergence = texture2D(uDivergence, vUv).x;
            float pressure = (L + R + B + T - divergence) * 0.25;
            gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
        }
      `
    );

    gradientSubtractShader = compileShader(
      ctx.FRAGMENT_SHADER,
      `
        precision mediump float;
        precision mediump sampler2D;
        varying highp vec2 vUv;
        varying highp vec2 vL;
        varying highp vec2 vR;
        varying highp vec2 vT;
        varying highp vec2 vB;
        uniform sampler2D uPressure;
        uniform sampler2D uVelocity;
        vec2 boundary (vec2 uv) { return uv; }
        void main () {
            float L = texture2D(uPressure, boundary(vL)).x;
            float R = texture2D(uPressure, boundary(vR)).x;
            float T = texture2D(uPressure, boundary(vT)).x;
            float B = texture2D(uPressure, boundary(vB)).x;
            vec2 velocity = texture2D(uVelocity, vUv).xy;
            velocity.xy -= vec2(R - L, T - B);
            gl_FragColor = vec4(velocity, 0.0, 1.0);
        }
      `
    );
  } catch {
    return noop;
  }

  const blit = (() => {
    ctx.bindBuffer(ctx.ARRAY_BUFFER, ctx.createBuffer());
    ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), ctx.STATIC_DRAW);
    ctx.bindBuffer(ctx.ELEMENT_ARRAY_BUFFER, ctx.createBuffer());
    ctx.bufferData(ctx.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), ctx.STATIC_DRAW);
    ctx.vertexAttribPointer(0, 2, ctx.FLOAT, false, 0, 0);
    ctx.enableVertexAttribArray(0);

    return (destination: WebGLFramebuffer | null) => {
      ctx.bindFramebuffer(ctx.FRAMEBUFFER, destination);
      ctx.drawElements(ctx.TRIANGLES, 6, ctx.UNSIGNED_SHORT, 0);
    };
  })();

  const clearProgram = new GLProgram(baseVertexShader, clearShader);
  const colorProgram = new GLProgram(baseVertexShader, colorShader);
  const displayProgram = new GLProgram(baseVertexShader, displayShader);
  const displayShadingProgram = new GLProgram(baseVertexShader, displayShadingShader);
  const splatProgram = new GLProgram(baseVertexShader, splatShader);
  const advectionProgram = new GLProgram(
    baseVertexShader,
    supportLinearFiltering ? advectionShader : advectionManualShader
  );
  const divergenceProgram = new GLProgram(baseVertexShader, divergenceShader);
  const curlProgram = new GLProgram(baseVertexShader, curlShader);
  const vorticityProgram = new GLProgram(baseVertexShader, vorticityShader);
  const pressureProgram = new GLProgram(baseVertexShader, pressureShader);
  const gradientSubtractProgram = new GLProgram(baseVertexShader, gradientSubtractShader);

  let simWidth = 0;
  let simHeight = 0;
  let dyeWidth = 0;
  let dyeHeight = 0;
  let density: DoubleFBO | null = null;
  let velocity: DoubleFBO | null = null;
  let divergence: FBO;
  let curl: FBO;
  let pressure: DoubleFBO;

  function getResolution(resolution: number) {
    let aspectRatio = ctx.drawingBufferWidth / Math.max(1, ctx.drawingBufferHeight);
    if (aspectRatio < 1) aspectRatio = 1.0 / aspectRatio;
    const max = Math.round(resolution * aspectRatio);
    const min = Math.round(resolution);
    return ctx.drawingBufferWidth > ctx.drawingBufferHeight
      ? { width: max, height: min }
      : { width: min, height: max };
  }

  function createFBO(w: number, h: number, internalFormat: number, format: number, type: number, param: number): FBO {
    ctx.activeTexture(ctx.TEXTURE0);
    const texture = ctx.createTexture();
    ctx.bindTexture(ctx.TEXTURE_2D, texture);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MIN_FILTER, param);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MAG_FILTER, param);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_S, ctx.CLAMP_TO_EDGE);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_T, ctx.CLAMP_TO_EDGE);
    ctx.texImage2D(ctx.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null);

    const fbo = ctx.createFramebuffer();
    ctx.bindFramebuffer(ctx.FRAMEBUFFER, fbo);
    ctx.framebufferTexture2D(ctx.FRAMEBUFFER, ctx.COLOR_ATTACHMENT0, ctx.TEXTURE_2D, texture, 0);
    ctx.viewport(0, 0, w, h);
    ctx.clear(ctx.COLOR_BUFFER_BIT);

    return {
      texture,
      fbo,
      width: w,
      height: h,
      attach(id: number) {
        ctx.activeTexture(ctx.TEXTURE0 + id);
        ctx.bindTexture(ctx.TEXTURE_2D, texture);
        return id;
      },
    };
  }

  function createDoubleFBO(
    w: number,
    h: number,
    internalFormat: number,
    format: number,
    type: number,
    param: number
  ): DoubleFBO {
    let fbo1 = createFBO(w, h, internalFormat, format, type, param);
    let fbo2 = createFBO(w, h, internalFormat, format, type, param);
    return {
      get read() {
        return fbo1;
      },
      set read(value) {
        fbo1 = value;
      },
      get write() {
        return fbo2;
      },
      set write(value) {
        fbo2 = value;
      },
      swap() {
        const temp = fbo1;
        fbo1 = fbo2;
        fbo2 = temp;
      },
    };
  }

  function resizeFBO(
    target: FBO,
    w: number,
    h: number,
    internalFormat: number,
    format: number,
    type: number,
    param: number
  ): FBO {
    const newFBO = createFBO(w, h, internalFormat, format, type, param);
    clearProgram.bind();
    ctx.uniform1i(clearProgram.uniforms.uTexture, target.attach(0));
    ctx.uniform1f(clearProgram.uniforms.value, 1);
    blit(newFBO.fbo);
    return newFBO;
  }

  function resizeDoubleFBO(
    target: DoubleFBO,
    w: number,
    h: number,
    internalFormat: number,
    format: number,
    type: number,
    param: number
  ): DoubleFBO {
    target.read = resizeFBO(target.read, w, h, internalFormat, format, type, param);
    target.write = createFBO(w, h, internalFormat, format, type, param);
    return target;
  }

  function initFramebuffers() {
    const simRes = getResolution(config.SIM_RESOLUTION);
    const dyeRes = getResolution(config.DYE_RESOLUTION);

    simWidth = simRes.width;
    simHeight = simRes.height;
    dyeWidth = dyeRes.width;
    dyeHeight = dyeRes.height;

    const filtering = supportLinearFiltering ? ctx.LINEAR : ctx.NEAREST;

    if (!density) {
      density = createDoubleFBO(
        dyeWidth,
        dyeHeight,
        formatRGBA!.internalFormat,
        formatRGBA!.format,
        halfFloatTexType,
        filtering
      );
    } else {
      density = resizeDoubleFBO(
        density,
        dyeWidth,
        dyeHeight,
        formatRGBA!.internalFormat,
        formatRGBA!.format,
        halfFloatTexType,
        filtering
      );
    }

    if (!velocity) {
      velocity = createDoubleFBO(
        simWidth,
        simHeight,
        formatRG!.internalFormat,
        formatRG!.format,
        halfFloatTexType,
        filtering
      );
    } else {
      velocity = resizeDoubleFBO(
        velocity,
        simWidth,
        simHeight,
        formatRG!.internalFormat,
        formatRG!.format,
        halfFloatTexType,
        filtering
      );
    }

    divergence = createFBO(simWidth, simHeight, formatR!.internalFormat, formatR!.format, halfFloatTexType, ctx.NEAREST);
    curl = createFBO(simWidth, simHeight, formatR!.internalFormat, formatR!.format, halfFloatTexType, ctx.NEAREST);
    pressure = createDoubleFBO(
      simWidth,
      simHeight,
      formatR!.internalFormat,
      formatR!.format,
      halfFloatTexType,
      ctx.NEAREST
    );
  }

  function HSVtoRGB(h: number, s: number, v: number) {
    let r = 0,
      g = 0,
      b = 0;
    const i = Math.floor(h * 6);
    const f = h * 6 - i;
    const p = v * (1 - s);
    const q = v * (1 - f * s);
    const t = v * (1 - (1 - f) * s);

    switch (i % 6) {
      case 0: r = v; g = t; b = p; break;
      case 1: r = q; g = v; b = p; break;
      case 2: r = p; g = v; b = t; break;
      case 3: r = p; g = q; b = v; break;
      case 4: r = t; g = p; b = v; break;
      case 5: r = v; g = p; b = q; break;
    }
    return { r, g, b };
  }

  function generateColor() {
    const h = 0.5 + Math.random() * 0.42;
    const c = HSVtoRGB(h, 0.95, 1.0);
    c.r *= 0.92;
    c.g *= 0.92;
    c.b *= 0.92;
    return c;
  }

  function splat(x: number, y: number, dx: number, dy: number, color: { r: number; g: number; b: number }) {
    if (!velocity || !density) return;
    ctx.viewport(0, 0, simWidth, simHeight);
    splatProgram.bind();
    ctx.uniform1i(splatProgram.uniforms.uTarget, velocity.read.attach(0));
    ctx.uniform1f(splatProgram.uniforms.aspectRatio, canvas.width / Math.max(1, canvas.height));
    ctx.uniform2f(splatProgram.uniforms.point, x / Math.max(1, canvas.width), 1.0 - y / Math.max(1, canvas.height));
    ctx.uniform3f(splatProgram.uniforms.color, dx, -dy, 1.0);
    ctx.uniform1f(splatProgram.uniforms.radius, config.SPLAT_RADIUS / 100.0);
    blit(velocity.write.fbo);
    velocity.swap();

    ctx.viewport(0, 0, dyeWidth, dyeHeight);
    ctx.uniform1i(splatProgram.uniforms.uTarget, density.read.attach(0));
    ctx.uniform3f(splatProgram.uniforms.color, color.r, color.g, color.b);
    blit(density.write.fbo);
    density.swap();
  }

  function multipleSplats(amount: number) {
    for (let i = 0; i < amount; i++) {
      const color = generateColor();
      color.r *= 10.0;
      color.g *= 10.0;
      color.b *= 10.0;
      const x = canvas.width * Math.random();
      const y = canvas.height * Math.random();
      const dx = 1000 * (Math.random() - 0.5);
      const dy = 1000 * (Math.random() - 0.5);
      splat(x, y, dx, dy, color);
    }
  }

  initFramebuffers();
  if (mode === 'ambient') {
    multipleSplats(34);
    for (let i = 0; i < 8; i++) {
      splatStack.push(10 + Math.floor(Math.random() * 10));
    }
  }

  let lastColorChangeTime = Date.now();
  let virtualSeeded = false;
  let orbitAngle = 0;
  let vPrevX = 0;
  let vPrevY = 0;
  let virtualColor: { r: number; g: number; b: number } | null = null;
  let lastVColorTime = 0;
  const engineStart = Date.now();
  const ORBIT_RADIUS = 300;
  const ORBIT_SPEED = 0.026;
  const ORBIT_START_DELAY = 700;

  let rafHandle = 0;
  let destroyed = false;
  let isVisible = true;

  function driveVirtualPointer() {
    if (Date.now() - engineStart < ORBIT_START_DELAY) return;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const base = Math.min(ORBIT_RADIUS, canvas.width * 0.35, canvas.height * 0.35);
    const r = base * (0.72 + 0.28 * Math.sin(orbitAngle * 0.37));
    orbitAngle += ORBIT_SPEED;
    const x = cx + Math.cos(orbitAngle) * r;
    const y = cy + Math.sin(orbitAngle) * r;
    if (!virtualSeeded) {
      virtualSeeded = true;
      vPrevX = x;
      vPrevY = y;
      return;
    }
    if (!virtualColor || Date.now() - lastVColorTime > 120) {
      virtualColor = generateColor();
      virtualColor.r *= 3.2;
      virtualColor.g *= 3.2;
      virtualColor.b *= 3.2;
      lastVColorTime = Date.now();
    }
    const dx = (x - vPrevX) * 9.0;
    const dy = (y - vPrevY) * 9.0;
    vPrevX = x;
    vPrevY = y;
    splat(x, y, dx, dy, virtualColor);
  }

  function input() {
    if (splatStack.length > 0) {
      const count = splatStack.pop();
      if (count) multipleSplats(count);
    }

    for (let i = 0; i < pointers.length; i++) {
      const p = pointers[i];
      if (p.moved) {
        const col = Array.isArray(p.color)
          ? { r: p.color[0], g: p.color[1], b: p.color[2] }
          : p.color;
        splat(p.x, p.y, p.dx, p.dy, col);
        p.moved = false;
      }
    }

    if (!config.COLORFUL) return;

    if (lastColorChangeTime + 100 < Date.now()) {
      lastColorChangeTime = Date.now();
      for (let i = 0; i < pointers.length; i++) {
        pointers[i].color = generateColor();
      }
    }
  }

  function step(dt: number) {
    if (!velocity || !density) return;
    ctx.disable(ctx.BLEND);
    ctx.viewport(0, 0, simWidth, simHeight);

    curlProgram.bind();
    ctx.uniform2f(curlProgram.uniforms.texelSize, 1.0 / simWidth, 1.0 / simHeight);
    ctx.uniform1i(curlProgram.uniforms.uVelocity, velocity.read.attach(0));
    blit(curl.fbo);

    vorticityProgram.bind();
    ctx.uniform2f(vorticityProgram.uniforms.texelSize, 1.0 / simWidth, 1.0 / simHeight);
    ctx.uniform1i(vorticityProgram.uniforms.uVelocity, velocity.read.attach(0));
    ctx.uniform1i(vorticityProgram.uniforms.uCurl, curl.attach(1));
    ctx.uniform1f(vorticityProgram.uniforms.curl, config.CURL);
    ctx.uniform1f(vorticityProgram.uniforms.dt, dt);
    blit(velocity.write.fbo);
    velocity.swap();

    divergenceProgram.bind();
    ctx.uniform2f(divergenceProgram.uniforms.texelSize, 1.0 / simWidth, 1.0 / simHeight);
    ctx.uniform1i(divergenceProgram.uniforms.uVelocity, velocity.read.attach(0));
    blit(divergence.fbo);

    clearProgram.bind();
    ctx.uniform1i(clearProgram.uniforms.uTexture, pressure.read.attach(0));
    ctx.uniform1f(clearProgram.uniforms.value, config.PRESSURE_DISSIPATION);
    blit(pressure.write.fbo);
    pressure.swap();

    pressureProgram.bind();
    ctx.uniform2f(pressureProgram.uniforms.texelSize, 1.0 / simWidth, 1.0 / simHeight);
    ctx.uniform1i(pressureProgram.uniforms.uDivergence, divergence.attach(0));
    for (let i = 0; i < config.PRESSURE_ITERATIONS; i++) {
      ctx.uniform1i(pressureProgram.uniforms.uPressure, pressure.read.attach(1));
      blit(pressure.write.fbo);
      pressure.swap();
    }

    gradientSubtractProgram.bind();
    ctx.uniform2f(gradientSubtractProgram.uniforms.texelSize, 1.0 / simWidth, 1.0 / simHeight);
    ctx.uniform1i(gradientSubtractProgram.uniforms.uPressure, pressure.read.attach(0));
    ctx.uniform1i(gradientSubtractProgram.uniforms.uVelocity, velocity.read.attach(1));
    blit(velocity.write.fbo);
    velocity.swap();

    advectionProgram.bind();
    ctx.uniform2f(advectionProgram.uniforms.texelSize, 1.0 / simWidth, 1.0 / simHeight);
    if (!supportLinearFiltering) {
      ctx.uniform2f(advectionProgram.uniforms.dyeTexelSize, 1.0 / simWidth, 1.0 / simHeight);
    }
    const velocityId = velocity.read.attach(0);
    ctx.uniform1i(advectionProgram.uniforms.uVelocity, velocityId);
    ctx.uniform1i(advectionProgram.uniforms.uSource, velocityId);
    ctx.uniform1f(advectionProgram.uniforms.dt, dt);
    ctx.uniform1f(advectionProgram.uniforms.dissipation, config.VELOCITY_DISSIPATION);
    blit(velocity.write.fbo);
    velocity.swap();

    ctx.viewport(0, 0, dyeWidth, dyeHeight);

    if (!supportLinearFiltering) {
      ctx.uniform2f(advectionProgram.uniforms.dyeTexelSize, 1.0 / dyeWidth, 1.0 / dyeHeight);
    }
    ctx.uniform1i(advectionProgram.uniforms.uVelocity, velocity.read.attach(0));
    ctx.uniform1i(advectionProgram.uniforms.uSource, density.read.attach(1));
    ctx.uniform1f(advectionProgram.uniforms.dissipation, config.DENSITY_DISSIPATION);
    blit(density.write.fbo);
    density.swap();
  }

  function render() {
    if (!density) return;
    ctx.blendFunc(ctx.ONE, ctx.ONE_MINUS_SRC_ALPHA);
    ctx.enable(ctx.BLEND);

    const width = ctx.drawingBufferWidth;
    const height = ctx.drawingBufferHeight;
    ctx.viewport(0, 0, width, height);

    colorProgram.bind();
    const bc = config.BACK_COLOR;
    ctx.uniform4f(colorProgram.uniforms.color, bc.r / 255, bc.g / 255, bc.b / 255, 1);
    blit(null);

    if (config.SHADING) {
      displayShadingProgram.bind();
      ctx.uniform2f(displayShadingProgram.uniforms.texelSize, 1.0 / width, 1.0 / height);
      ctx.uniform1i(displayShadingProgram.uniforms.uTexture, density.read.attach(0));
    } else {
      displayProgram.bind();
      ctx.uniform1i(displayProgram.uniforms.uTexture, density.read.attach(0));
    }
    blit(null);
  }

  function resizeCanvas() {
    if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
      canvas.width = canvas.clientWidth || window.innerWidth;
      canvas.height = canvas.clientHeight || window.innerHeight;
      initFramebuffers();
    }
  }

  function update() {
    rafHandle = 0;
    if (destroyed || !isVisible) return;
    resizeCanvas();
    if (mode === 'ambient') {
      driveVirtualPointer();
    }
    input();
    if (!config.PAUSED) step(0.016);
    render();
    rafHandle = requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !rafHandle && !destroyed) {
        rafHandle = requestAnimationFrame(update);
      } else if (!isVisible && rafHandle) {
        cancelAnimationFrame(rafHandle);
        rafHandle = 0;
      }
    },
    { threshold: 0.01 }
  );
  observer.observe(canvas);

  rafHandle = requestAnimationFrame(update);

  function pointerPos(clientX: number, clientY: number) {
    const rect = canvas.getBoundingClientRect();
    return { x: clientX - rect.left, y: clientY - rect.top };
  }

  const teardown: Array<() => void> = [];
  function on(
    target: Window,
    type: string,
    handler: EventListenerOrEventListenerObject,
    opts?: AddEventListenerOptions
  ) {
    target.addEventListener(type, handler, opts);
    teardown.push(() => target.removeEventListener(type, handler, opts));
  }

  on(
    window,
    'mousemove',
    ((e: MouseEvent) => {
      const { x, y } = pointerPos(e.clientX, e.clientY);
      const p = pointers[0];
      if (!p.everMoved) {
        p.everMoved = true;
        p.x = x;
        p.y = y;
        p.down = true;
        return;
      }
      p.down = true;
      p.moved = true;
      p.dx = (x - p.x) * 5.0;
      p.dy = (y - p.y) * 5.0;
      p.x = x;
      p.y = y;
      p.color = generateColor();
    }) as EventListener,
    { passive: true }
  );

  on(
    window,
    'touchmove',
    ((e: TouchEvent) => {
      const touches = e.targetTouches;
      for (let i = 0; i < touches.length; i++) {
        if (i >= pointers.length) {
          pointers.push({
            id: -1,
            x: 0,
            y: 0,
            dx: 0,
            dy: 0,
            down: false,
            moved: false,
            color: [30, 0, 300],
          });
        }
        const p = pointers[i];
        const { x, y } = pointerPos(touches[i].clientX, touches[i].clientY);
        p.down = true;
        p.moved = p.everMoved === true;
        p.everMoved = true;
        p.dx = (x - p.x) * 8.0;
        p.dy = (y - p.y) * 8.0;
        p.x = x;
        p.y = y;
      }
    }) as EventListener,
    { passive: true }
  );

  on(
    window,
    'touchstart',
    ((e: TouchEvent) => {
      const touches = e.targetTouches;
      for (let i = 0; i < touches.length; i++) {
        if (i >= pointers.length) {
          pointers.push({
            id: -1,
            x: 0,
            y: 0,
            dx: 0,
            dy: 0,
            down: false,
            moved: false,
            color: [30, 0, 300],
          });
        }
        const p = pointers[i];
        const { x, y } = pointerPos(touches[i].clientX, touches[i].clientY);
        p.id = touches[i].identifier;
        p.down = true;
        p.x = x;
        p.y = y;
        p.color = generateColor();
      }
    }) as EventListener,
    { passive: true }
  );

  on(window, 'mouseup', () => {
    pointers[0].down = false;
  });

  on(window, 'touchend', ((e: TouchEvent) => {
    const touches = e.changedTouches;
    for (let i = 0; i < touches.length; i++) {
      for (let j = 0; j < pointers.length; j++) {
        if (touches[i].identifier === pointers[j].id) {
          pointers[j].down = false;
        }
      }
    }
  }) as EventListener);

  let lastScrollColorTime = 0;
  let scrollColor = generateColor();

  const driveScroll = (progress: number, delta: number) => {
    if (destroyed || mode !== 'scroll' || !isVisible) return;
    const absDelta = Math.abs(delta);
    if (absDelta < 0.0004) return;

    const now = Date.now();
    if (now - lastScrollColorTime > 90) {
      scrollColor = generateColor();
      lastScrollColorTime = now;
    }

    const w = canvas.width || window.innerWidth;
    const h = canvas.height || window.innerHeight;
    const dir = delta >= 0 ? 1 : -1;
    // Sweep organically across the negative space as scroll progresses
    const x = w * (0.2 + 0.6 * progress + Math.sin(progress * Math.PI * 2.2) * 0.14);
    const y = h * (0.25 + 0.5 * Math.cos(progress * Math.PI * 1.6) * 0.5 + 0.25);
    const strength = Math.min(260, 45 + absDelta * 3200);
    const dx = Math.cos(progress * Math.PI * 2) * strength * dir;
    const dy = (Math.sin(progress * Math.PI * 2) * 0.6 + 0.7) * strength * dir;
    const boost = 1.6;
    splat(x, y, dx, dy, {
      r: scrollColor.r * boost,
      g: scrollColor.g * boost,
      b: scrollColor.b * boost,
    });
  };

  return {
    destroy() {
      destroyed = true;
      observer.disconnect();
      if (rafHandle) cancelAnimationFrame(rafHandle);
      for (const off of teardown) off();
    },
    driveScroll,
  };
}

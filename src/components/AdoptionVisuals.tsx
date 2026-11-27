import React, { useEffect, useRef } from 'react';
import type { FrictionPoint, StudioArtifact } from '../data/aiAdoptionData';

interface SystemNode {
  bx: number;
  by: number;
  sx: number;
  sy: number;
  r: number;
  phase: number;
  ring: number;
}

/**
 * Evolving 5-stage visual system anchored behind the storytelling flow:
 * 0.0 (Capability) -> scattered nodes
 * 1.0 (Friction)   -> tension & stalled connections
 * 2.0 (Design)     -> lime filaments bridging structure
 * 3.0 (Adoption)   -> coherent orbital flow
 * 4.0 (Transform)  -> expanding harmonic lattice
 */
export const AdoptionSystemCanvas: React.FC<{ stageProgressRef: React.MutableRefObject<number> }> = ({
  stageProgressRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let smoothStage = stageProgressRef.current;

    const nodes: SystemNode[] = Array.from({ length: 42 }, (_, i) => {
      const ring = i % 3;
      const angle = (i / 42) * Math.PI * 2;
      return {
        bx: 0.5 + Math.cos(angle) * (0.14 + ring * 0.11),
        by: 0.5 + Math.sin(angle) * (0.16 + ring * 0.12),
        sx: 0.1 + ((i * 73) % 80) / 100,
        sy: 0.14 + ((i * 41) % 72) / 100,
        r: i % 5 === 0 ? 2.6 : 1.5,
        phase: i * 0.45,
        ring,
      };
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const draw = (time: number) => {
      const target = stageProgressRef.current;
      smoothStage += (target - smoothStage) * (prefersReducedMotion ? 1 : 0.08);
      const t = prefersReducedMotion ? 0 : time * 0.0007;

      ctx.clearRect(0, 0, width, height);

      // Alignment factor rises from Stage 02 (Design) onward
      const align = Math.min(1, Math.max(0, (smoothStage - 0.8) / 2.0));
      // Expansion factor rises in Stage 04-05 (Transform)
      const expand = Math.min(1, Math.max(0, (smoothStage - 2.6) / 1.4));
      // Friction tension peaks around stage 1.0
      const friction = Math.max(0, 1 - Math.abs(smoothStage - 1.0));

      // Atmospheric surreal liquid-dark aura
      const cx = width * 0.5;
      const cy = height * 0.5;
      const haloRadius = Math.max(width, height) * (0.38 + expand * 0.24);
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, haloRadius);
      grad.addColorStop(0, `rgba(223, 252, 83, ${(0.055 + align * 0.08).toFixed(3)})`);
      grad.addColorStop(0.42, `rgba(124, 58, 237, ${(0.045 + friction * 0.045).toFixed(3)})`);
      grad.addColorStop(0.74, `rgba(56, 189, 248, ${(0.025 + align * 0.03).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Compute interpolated positions
      const pts = nodes.map((n, idx) => {
        const orbitAngle = t * (0.35 + n.ring * 0.12) + n.phase;
        const scale = 1 + expand * 0.32;
        const targetX = 0.5 + Math.cos(orbitAngle) * (0.12 + n.ring * 0.09) * scale;
        const targetY = 0.5 + Math.sin(orbitAngle) * (0.15 + n.ring * 0.1) * scale;

        const driftX = n.sx + Math.sin(t + n.phase) * 0.025;
        const driftY = n.sy + Math.cos(t * 0.9 + n.phase) * 0.025;

        const jitter = friction * Math.sin(t * 5 + idx) * 0.008;
        const x = (driftX * (1 - align) + targetX * align + jitter) * width;
        const y = (driftY * (1 - align) + targetY * align) * height;
        return { x, y, r: n.r, ring: n.ring };
      });

      // Draw connections
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        if (align > 0.12) {
          ctx.strokeStyle = `rgba(223, 252, 83, ${(align * 0.18).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        } else if (friction > 0.25 && i % 2 === 0) {
          // Broken/interrupted attempts during Friction stage
          ctx.strokeStyle = `rgba(255, 255, 255, ${(friction * 0.14).toFixed(3)})`;
          ctx.setLineDash([4, 7]);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo((a.x + cx) * 0.5, (a.y + cy) * 0.5);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      // Draw nodes
      for (const p of pts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        const limeAlpha = 0.18 + align * 0.62;
        ctx.fillStyle =
          p.ring === 0 || align > 0.5
            ? `rgba(223, 252, 83, ${limeAlpha.toFixed(3)})`
            : `rgba(255, 255, 255, ${(0.22 + align * 0.35).toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    window.addEventListener('resize', resize);
    if (prefersReducedMotion) {
      draw(0);
    } else {
      rafId = requestAnimationFrame(draw);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [stageProgressRef]);

  return <canvas ref={canvasRef} className="adopt-system-canvas" aria-hidden="true" />;
};

/**
 * Interactive system diagram for Section 03 ("Where does AI adoption get stuck?").
 * Shows either the broken/isolated state or AuraLab's bridged design response.
 */
export const FrictionSystemDiagram: React.FC<{
  point: FrictionPoint;
  bridged: boolean;
}> = ({ point, bridged }) => {
  return (
    <div className="adopt-friction-diagram" data-friction={point.id} data-bridged={bridged}>
      <svg viewBox="0 0 440 240" className="adopt-friction-svg" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="frictionGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={bridged ? '#DFFC53' : '#FF5A79'} stopOpacity="0.16" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="220" cy="120" r="110" fill="url(#frictionGlow)" />

        {/* Left: AI Capability */}
        <circle cx="88" cy="120" r="22" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
        <circle cx="88" cy="120" r="5" fill="#ffffff" />
        <text x="54" y="164" fill="rgba(255,255,255,0.52)" fontSize="10" letterSpacing="1.6">
          CAPABILITY
        </text>

        {/* Right: Everyday Work */}
        <circle
          cx="352"
          cy="120"
          r="22"
          stroke={bridged ? '#DFFC53' : 'rgba(255,255,255,0.22)'}
          strokeWidth="1.2"
          strokeDasharray={bridged ? 'none' : '4 4'}
        />
        <circle cx="352" cy="120" r="5" fill={bridged ? '#DFFC53' : 'rgba(255,255,255,0.35)'} />
        <text x="314" y="164" fill={bridged ? '#DFFC53' : 'rgba(255,255,255,0.45)'} fontSize="10" letterSpacing="1.6">
          DAILY WORK
        </text>

        {/* Center state */}
        {bridged ? (
          <g>
            <path d="M110 120 C168 78, 272 78, 330 120" stroke="#DFFC53" strokeWidth="1.6" />
            <path d="M110 120 L330 120" stroke="#DFFC53" strokeWidth="1.4" strokeOpacity="0.55" />
            <circle cx="220" cy="99" r="6" fill="#DFFC53" />
            <circle cx="220" cy="99" r="14" stroke="rgba(223,252,83,0.4)" strokeWidth="1" />
          </g>
        ) : (
          <g>
            {point.id === 'value' && (
              <>
                <path d="M110 120 L185 84" stroke="rgba(255,255,255,0.3)" strokeDasharray="3 5" />
                <path d="M110 120 L185 156" stroke="rgba(255,255,255,0.3)" strokeDasharray="3 5" />
                <circle cx="192" cy="84" r="3" fill="#FF6B8B" />
                <circle cx="192" cy="156" r="3" fill="#FF6B8B" />
              </>
            )}
            {point.id === 'first-step' && (
              <>
                <line x1="110" y1="120" x2="194" y2="120" stroke="rgba(255,255,255,0.35)" />
                <line x1="204" y1="88" x2="204" y2="152" stroke="#FF6B8B" strokeWidth="2" />
              </>
            )}
            {point.id === 'trust' && (
              <>
                <line x1="110" y1="120" x2="196" y2="120" stroke="rgba(255,255,255,0.35)" strokeDasharray="4 4" />
                <line x1="244" y1="120" x2="330" y2="120" stroke="rgba(255,255,255,0.2)" strokeDasharray="4 4" />
                <circle cx="220" cy="120" r="12" stroke="#FF6B8B" strokeWidth="1.4" strokeDasharray="3 3" />
              </>
            )}
            {point.id === 'workflow' && (
              <>
                <path d="M110 120 L220 72 L308 72" stroke="rgba(255,255,255,0.28)" strokeDasharray="4 4" />
                <circle cx="352" cy="120" r="30" stroke="#FF6B8B" strokeWidth="1" strokeDasharray="3 5" />
              </>
            )}
          </g>
        )}
      </svg>

      <div className="adopt-friction-status">
        <span>{bridged ? 'DESIGN RESPONSE ACTIVE · CONNECTED' : point.systemStateLabel}</span>
      </div>
    </div>
  );
};

/**
 * Studio UI fragment composition for Section 04 ("Prompt-to-Design Studio Canvas").
 * Abstract yet recognizable product-design artifacts—not a fake chatbot.
 */
export const StudioArtifactPreview: React.FC<{ artifact: StudioArtifact }> = ({ artifact }) => {
  return (
    <div className="adopt-studio-preview" data-artifact={artifact.id}>
      <div className="adopt-studio-chrome">
        <span className="adopt-studio-dot" />
        <span className="adopt-studio-dot" />
        <span className="adopt-studio-label">
          ARTIFACT {artifact.index} · {artifact.label.toUpperCase()}
        </span>
      </div>

      <div className="adopt-studio-wireframe" aria-hidden="true">
        {artifact.id === 'experience' && (
          <div className="wf-grid">
            <div className="wf-card wf-accent">
              <span className="wf-tag">CONFIDENCE · HIGH</span>
              <div className="wf-bar w-80" />
              <div className="wf-bar w-60" />
            </div>
            <div className="wf-actions">
              <span className="wf-pill lime">Approve</span>
              <span className="wf-pill">Inspect reasoning</span>
            </div>
          </div>
        )}

        {artifact.id === 'workflow' && (
          <div className="wf-flow">
            <span className="wf-node">Existing Doc</span>
            <span className="wf-connector" />
            <span className="wf-node lime">Inline AI Assist</span>
            <span className="wf-connector" />
            <span className="wf-node">Team Handoff</span>
          </div>
        )}

        {artifact.id === 'onboarding' && (
          <div className="wf-grid">
            <div className="wf-row-chips">
              <span className="wf-pill lime">01 · Summarize brief</span>
              <span className="wf-pill">02 · Draft options</span>
              <span className="wf-pill">03 · Stress-test risks</span>
            </div>
            <div className="wf-bar w-90" />
          </div>
        )}

        {artifact.id === 'behavior' && (
          <div className="wf-flow">
            <span className="wf-node">Cue</span>
            <span className="wf-connector" />
            <span className="wf-node">First Win</span>
            <span className="wf-connector" />
            <span className="wf-node lime">Daily Habit</span>
          </div>
        )}

        {artifact.id === 'trust' && (
          <div className="wf-grid">
            <div className="wf-card">
              <span className="wf-tag">SOURCE TRACE · 3 VERIFIED</span>
              <div className="wf-bar w-70" />
            </div>
            <div className="wf-actions">
              <span className="wf-pill lime">Edit assumption</span>
              <span className="wf-pill">Undo step</span>
            </div>
          </div>
        )}

        {artifact.id === 'measurement' && (
          <div className="wf-bars">
            <span style={{ height: '32%' }} />
            <span style={{ height: '48%' }} />
            <span style={{ height: '64%' }} />
            <span className="lime" style={{ height: '86%' }} />
            <span className="lime" style={{ height: '94%' }} />
          </div>
        )}
      </div>

      <div className="adopt-studio-meta">
        <h3>{artifact.headline}</h3>
        <p>{artifact.caption}</p>
        <div className="adopt-studio-specs">
          {artifact.specs.map((spec) => (
            <span key={spec}>{spec}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

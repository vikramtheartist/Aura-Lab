import { assetUrl } from './assetUrl';

export interface HeroMediaLoadState {
  posterReady: boolean;
  videoBlobUrl: string | null;
  progress: number; // 0..1 combined asset download progress
  completed: boolean;
  failed: boolean;
}

type Listener = (state: HeroMediaLoadState) => void;

const state: HeroMediaLoadState = {
  posterReady: false,
  videoBlobUrl: null,
  progress: 0,
  completed: false,
  failed: false,
};

let inflightPromise: Promise<HeroMediaLoadState> | null = null;
const listeners = new Set<Listener>();

function emit() {
  const snapshot = { ...state };
  listeners.forEach((fn) => fn(snapshot));
}

export function subscribeHeroMedia(listener: Listener): () => void {
  listeners.add(listener);
  listener({ ...state });
  return () => {
    listeners.delete(listener);
  };
}

export function getHeroMediaState(): HeroMediaLoadState {
  return { ...state };
}

function preloadPoster(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    const done = () => {
      state.posterReady = true;
      resolve();
    };
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(done).catch(done);
      } else {
        done();
      }
    };
    img.onerror = done;
    img.src = src;
    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().then(done).catch(done);
      } else {
        done();
      }
    }
  });
}

/**
 * Preload only the hero poster; the MP4 is managed directly by the browser for
 * metadata/range requests and scroll seeking.
 */
export function startHeroMediaPreload(): Promise<HeroMediaLoadState> {
  if (state.completed) {
    return Promise.resolve({ ...state });
  }
  if (inflightPromise) {
    return inflightPromise;
  }

  const posterSrc = assetUrl('1%20Hero%20.png');
  const stampSrc = assetUrl('Adoption%20Stamp.png');

  inflightPromise = Promise.all([preloadPoster(posterSrc), preloadPoster(stampSrc)]).then(() => {
    state.posterReady = true;
    state.progress = 1;
    state.completed = true;
    emit();
    return { ...state };
  });

  return inflightPromise;
}

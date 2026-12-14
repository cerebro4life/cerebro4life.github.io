export interface GlassOptions {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  radius?: number;
  refraction?: number;
  bezel?: number;
  curvature?: number;
  ior?: number;
  invert?: boolean;
  magnify?: boolean;
  chroma?: number;
  blur?: number;
  specular?: number;
  specularWidth?: number;
  lightAngle?: number;
  mapScale?: number;
  mode?: "filter" | "backdrop";
  fit?: boolean;
  clip?: boolean;
  hidden?: boolean;
  sync?: boolean;
}

export interface GlassInstance {
  update(next?: GlassOptions): void;
  flush(): void;
  readonly params: Required<Pick<GlassOptions, "x" | "y" | "width" | "height" | "radius">>;
  readonly filterId: string;
  destroy(): void;
}

export interface SpringOptions {
  stiffness?: number;
  damping?: number;
  mass?: number;
}

export interface SpringInstance {
  set(next: number, opts?: { immediate?: boolean }): void;
  readonly value: number;
  readonly target: number;
  stop(): void;
}

export const engine: "blink" | "webkit" | "gecko" | "unknown";
export const reducedMotion: { readonly matches: boolean };
export function createGlass(target: HTMLElement, options?: GlassOptions): GlassInstance;
export function createSpring(
  initial: number,
  onUpdate: (value: number, velocity: number) => void,
  options?: SpringOptions
): SpringInstance;

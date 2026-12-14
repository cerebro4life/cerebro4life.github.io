import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  createGlass,
  createSpring,
  engine,
  reducedMotion,
  type GlassInstance,
  type SpringInstance,
} from "../lib/liquid-glass.js";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const LENS_BLEED = 12;

/* ------------------------------------------------------------------------------------------------ */
/* LiquidPanel — Fast 60fps frosted glass surface with specular rim                                 */
/* ------------------------------------------------------------------------------------------------ */

interface LiquidPanelProps {
  children: ReactNode;
  className?: string;
  variant?: "bar" | "dropdown" | "panel" | "sdg";
  as?: "div" | "nav" | "section";
  "aria-label"?: string;
}

export function LiquidPanel({
  children,
  className = "",
  variant = "panel",
  as = "div",
  "aria-label": ariaLabel,
}: LiquidPanelProps) {
  const Tag = as;
  return (
    <Tag aria-label={ariaLabel} className={`lg-panel lg-panel--${variant} ${className}`}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------------------------------------ */
/* LiquidGlassCard — Tactile translucent glass card with direct-DOM cursor specular sheen           */
/* ------------------------------------------------------------------------------------------------ */

interface LiquidGlassCardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

export function LiquidGlassCard({
  children,
  className = "",
  interactive = true,
}: LiquidGlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / Math.max(1, r.width)) * 100;
    const y = ((e.clientY - r.top) / Math.max(1, r.height)) * 100;
    el.style.setProperty("--mx", `${x.toFixed(1)}%`);
    el.style.setProperty("--my", `${y.toFixed(1)}%`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={interactive ? handleMove : undefined}
      className={`lg-glass-card ${interactive ? "lg-glass-card--interactive" : ""} ${className}`}
    >
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------ */
/* LiquidCursor — Hold-M desktop-only optical Liquid Glass Magnifier (hides OS cursor while held)   */
/* Completely disabled on phones/touch devices (hover: none / pointer: coarse) & reduced motion     */
/* ------------------------------------------------------------------------------------------------ */

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

export function LiquidCursor() {
  const [enabled, setEnabled] = useState(false);
  const dropletRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setEnabled(finePointer.matches && !reducedMotion.matches);
    sync();
    finePointer.addEventListener?.("change", sync);
    return () => finePointer.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = dropletRef.current;
    const badge = badgeRef.current;
    if (!el) return;

    const LENS_DIAMETER = 148;
    const LENS_RADIUS = LENS_DIAMETER / 2;
    const MIN_ZOOM = 1.08;
    const MAX_ZOOM = 3.6;

    const state = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      held: false,
      vis: 0,
      press: 0,
      zoom: 1.85,
    };
    let targetZoom = 1.85;
    let badgeTimer = 0;
    let glass: GlassInstance | null = null;

    // True linear optical magnification across the interior + curved Liquid Glass specular rim
    if (engine === "blink") {
      glass = createGlass(el, {
        mode: "backdrop",
        fit: true,
        hidden: true,
        magnify: true,
        refraction: (LENS_RADIUS / 0.88) * (1 - 1 / state.zoom),
        bezel: 1,
        curvature: 2,
        ior: 1.55,
        chroma: 0,
        blur: 0,
        specular: 0.9,
        specularWidth: 2,
        lightAngle: -125,
      });
    }

    const render = () => {
      if (state.vis < 0.02) {
        el.style.opacity = "0";
        el.style.visibility = "hidden";
        if (badge && !state.held) badge.style.opacity = "0";
        glass?.update({ hidden: true });
        return;
      }

      el.style.visibility = "visible";
      // Bubble stays a clean fixed 148px diameter; scrolling zooms the CONTENTS inside!
      const size = lerp(52, LENS_DIAMETER, state.vis);
      const w = size * (1 + 0.07 * state.press);
      const h = size * (1 - 0.05 * state.press);
      const tx = state.x - w / 2;
      const ty = state.y - h / 2;
      const r = Math.min(w, h) / 2;
      // Exact pixel displacement at the rim so the interior 88% scales cleanly by state.zoom
      const refraction = (r / 0.88) * (1 - 1 / state.zoom);

      el.style.width = `${w.toFixed(1)}px`;
      el.style.height = `${h.toFixed(1)}px`;
      el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
      el.style.opacity = clamp(state.vis, 0, 1).toFixed(3);

      if (badge) {
        badge.textContent = `${state.zoom.toFixed(1)}×`;
        badge.style.transform = `translate3d(${state.x.toFixed(1)}px, ${(ty + h + 8).toFixed(1)}px, 0) translateX(-50%)`;
      }

      glass?.update({
        hidden: false,
        width: w,
        height: h,
        radius: r,
        refraction,
      });
    };

    const flashBadge = () => {
      if (!badge) return;
      badge.style.opacity = "1";
      window.clearTimeout(badgeTimer);
      badgeTimer = window.setTimeout(() => {
        if (badge) badge.style.opacity = "0";
      }, 900);
    };

    const xs = createSpring(state.x, (v) => {
      state.x = v;
      if (state.vis >= 0.02) render();
    }, { stiffness: 620, damping: 38 });

    const ys = createSpring(state.y, (v) => {
      state.y = v;
      if (state.vis >= 0.02) render();
    }, { stiffness: 620, damping: 38 });

    const visSpring = createSpring(0, (v) => {
      state.vis = clamp(v, 0, 1);
      render();
    }, { stiffness: 460, damping: 30 });

    const pressSpring = createSpring(0, (v) => {
      state.press = clamp(v, 0, 1);
      if (state.vis >= 0.02) render();
    }, { stiffness: 580, damping: 30 });

    const zoomSpring = createSpring(state.zoom, (v) => {
      state.zoom = clamp(v, MIN_ZOOM, MAX_ZOOM);
      if (state.vis >= 0.02) render();
    }, { stiffness: 420, damping: 32 });

    const activate = () => {
      if (state.held) return;
      state.held = true;
      document.documentElement.classList.add("lg-magnifier-active");
      xs.set(state.x, { immediate: true });
      ys.set(state.y, { immediate: true });
      visSpring.set(1);
      flashBadge();
    };

    const deactivate = () => {
      if (!state.held) return;
      state.held = false;
      document.documentElement.classList.remove("lg-magnifier-active");
      pressSpring.set(0);
      visSpring.set(0);
      window.clearTimeout(badgeTimer);
      if (badge) badge.style.opacity = "0";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (state.held) {
        xs.set(e.clientX);
        ys.set(e.clientY);
      } else {
        state.x = e.clientX;
        state.y = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && state.held) {
        pressSpring.set(1);
      }
    };

    const onPointerUp = () => pressSpring.set(0);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (isEditableElement(e.target)) return;
      if (e.key.toLowerCase() === "m") {
        activate();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "m") {
        deactivate();
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (!state.held) return;
      e.preventDefault();
      // Scroll up (negative deltaY) zooms content IN; scroll down zooms content OUT
      const step = clamp(-e.deltaY * 0.0032, -0.45, 0.45);
      targetZoom = clamp(targetZoom + step, MIN_ZOOM, MAX_ZOOM);
      zoomSpring.set(targetZoom);
      flashBadge();
    };

    const onVisibilityChange = () => {
      if (document.hidden) deactivate();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", deactivate);
    document.documentElement.addEventListener("mouseleave", deactivate);
    document.addEventListener("visibilitychange", onVisibilityChange);

    render();

    return () => {
      window.clearTimeout(badgeTimer);
      document.documentElement.classList.remove("lg-magnifier-active");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", deactivate);
      document.documentElement.removeEventListener("mouseleave", deactivate);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      xs.stop();
      ys.stop();
      visSpring.stop();
      pressSpring.stop();
      zoomSpring.stop();
      glass?.destroy();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dropletRef}
        aria-hidden="true"
        className={`lg-cursor-droplet ${engine !== "blink" ? "lg-cursor-droplet--fallback" : ""}`}
      />
      <span ref={badgeRef} aria-hidden="true" className="lg-magnifier-badge font-secondary tabular-nums" />
    </>
  );
}

/* ------------------------------------------------------------------------------------------------ */
/* LiquidLens — Compact pointer-following optical magnifier lens (hover-activated, 60fps)           */
/* ------------------------------------------------------------------------------------------------ */

interface LiquidLensProps {
  children: ReactNode;
  className?: string;
  lensSize?: number;
  refraction?: number;
  chroma?: number;
  specular?: number;
  as?: "div" | "footer";
  "aria-label"?: string;
}

export function LiquidLens({
  children,
  className = "",
  lensSize = 46,
  refraction = 14,
  chroma = 0.14,
  specular = 0.78,
  as = "div",
  "aria-label": ariaLabel,
}: LiquidLensProps) {
  const hostRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLSpanElement>(null);
  const glassRef = useRef<GlassInstance | null>(null);
  const stateRef = useRef({ x: 0, y: 0, press: 0, presence: 0 });
  const xsRef = useRef<SpringInstance | null>(null);
  const ysRef = useRef<SpringInstance | null>(null);
  const psRef = useRef<SpringInstance | null>(null);
  const visRef = useRef<SpringInstance | null>(null);

  const renderLens = () => {
    const host = hostRef.current;
    const shadow = shadowRef.current;
    const glass = glassRef.current;
    if (!host || !shadow || !glass) return;

    const { x: px, y: py, press, presence } = stateRef.current;
    if (presence < 0.02) {
      glass.update({ hidden: true });
      shadow.style.opacity = "0";
      return;
    }

    const W = host.clientWidth;
    const H = host.clientHeight;
    if (W < 40 || H < 40) return;

    const scale = lerp(0.55, 1, presence);
    const w = lensSize * scale * (1 + 0.14 * press);
    const h = lensSize * scale * (1 - 0.08 * press);
    const x = clamp(px - w / 2, 0, Math.max(0, W - w));
    const y = clamp(py - h / 2, 0, Math.max(0, H - h));
    const r = Math.min(w, h) / 2;

    glass.update({ hidden: false, x, y, width: w, height: h, radius: r });
    shadow.style.width = `${w}px`;
    shadow.style.height = `${h}px`;
    shadow.style.borderRadius = `${r}px`;
    shadow.style.transform = `translate(${x}px, ${y}px)`;
    shadow.style.opacity = String(presence);
  };

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    glassRef.current = createGlass(content, {
      hidden: true,
      refraction,
      bezel: 0.85,
      curvature: 3,
      ior: 1.5,
      chroma,
      specular,
      specularWidth: 1.6,
      lightAngle: -125,
    });

    xsRef.current = createSpring(
      0,
      (val) => {
        stateRef.current.x = val;
        renderLens();
      },
      { stiffness: 540, damping: 36 }
    );

    ysRef.current = createSpring(
      0,
      (val) => {
        stateRef.current.y = val;
        renderLens();
      },
      { stiffness: 540, damping: 36 }
    );

    psRef.current = createSpring(
      0,
      (val) => {
        stateRef.current.press = val;
        renderLens();
      },
      { stiffness: 580, damping: 32 }
    );

    visRef.current = createSpring(
      0,
      (val) => {
        stateRef.current.presence = val;
        renderLens();
      },
      { stiffness: 520, damping: 34 }
    );

    return () => {
      xsRef.current?.stop();
      ysRef.current?.stop();
      psRef.current?.stop();
      visRef.current?.stop();
      glassRef.current?.destroy();
      glassRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lensSize, refraction, chroma, specular]);

  const follow = (e: ReactPointerEvent<HTMLElement>) => {
    const host = hostRef.current;
    if (!host) return;
    const r = host.getBoundingClientRect();
    const immediate = stateRef.current.presence < 0.05;
    xsRef.current?.set(e.clientX - r.left, { immediate });
    ysRef.current?.set(e.clientY - r.top, { immediate });
    visRef.current?.set(1);
  };

  const Tag = as;

  return (
    <Tag
      ref={hostRef as React.RefObject<HTMLDivElement & HTMLElement>}
      aria-label={ariaLabel}
      onPointerMove={follow}
      onPointerDown={(e) => {
        psRef.current?.set(1);
        follow(e);
      }}
      onPointerUp={() => psRef.current?.set(0)}
      onPointerCancel={() => {
        psRef.current?.set(0);
        visRef.current?.set(0);
      }}
      onPointerLeave={() => {
        psRef.current?.set(0);
        visRef.current?.set(0);
      }}
      className={`lg-lens-host ${className}`}
    >
      <div ref={contentRef} className="lg-lens-content">
        {children}
      </div>
      <span ref={shadowRef} aria-hidden="true" className="lg-lens-ring-shadow" />
    </Tag>
  );
}

/* ------------------------------------------------------------------------------------------------ */
/* LiquidPillButton — Zero-lag direct-DOM spring press-squish + cursor specular sheen               */
/* ------------------------------------------------------------------------------------------------ */

type LiquidPillTone = "glass" | "accent";

type LiquidPillCommon = {
  children: ReactNode;
  tone?: LiquidPillTone;
  className?: string;
};

type LiquidPillAnchor = LiquidPillCommon &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type LiquidPillButtonNative = LiquidPillCommon &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export type LiquidPillProps = LiquidPillAnchor | LiquidPillButtonNative;

export function LiquidPillButton(props: LiquidPillProps) {
  const { children, tone = "glass", className = "" } = props;
  const elRef = useRef<HTMLElement>(null);
  const springRef = useRef<SpringInstance | null>(null);

  useEffect(() => {
    springRef.current = createSpring(
      0,
      (p) => {
        const node = elRef.current;
        if (!node) return;
        const sx = 1 + 0.055 * p;
        const sy = 1 + 0.03 * p;
        node.style.transform = `scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
      },
      { stiffness: 520, damping: 26 }
    );
    return () => {
      springRef.current?.stop();
    };
  }, []);

  const handleMove = (e: ReactPointerEvent<HTMLElement>) => {
    const node = elRef.current;
    if (!node) return;
    const r = node.getBoundingClientRect();
    const x = ((e.clientX - r.left) / Math.max(1, r.width)) * 100;
    const y = ((e.clientY - r.top) / Math.max(1, r.height)) * 100;
    node.style.setProperty("--mx", `${x.toFixed(1)}%`);
    node.style.setProperty("--my", `${y.toFixed(1)}%`);
  };

  const handlers = {
    onPointerMove: handleMove,
    onPointerDown: () => springRef.current?.set(1),
    onPointerUp: () => springRef.current?.set(0),
    onPointerCancel: () => springRef.current?.set(0),
    onPointerLeave: () => springRef.current?.set(0),
  };

  const baseClass = `lg-pill-btn ${
    tone === "accent" ? "lg-pill-btn--accent" : "lg-pill-btn--glass"
  } ${className}`;

  if (typeof props.href === "string") {
    const { tone: _t, className: _c, children: _ch, ...rest } = props;
    return (
      <a
        {...rest}
        {...handlers}
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        className={baseClass}
      >
        <span className="relative z-[1] inline-flex items-center gap-2.5">{children}</span>
      </a>
    );
  }

  const { tone: _t, className: _c, children: _ch, type = "button", ...rest } =
    props as LiquidPillButtonNative;
  return (
    <button
      type={type}
      {...rest}
      {...handlers}
      ref={elRef as React.RefObject<HTMLButtonElement>}
      className={baseClass}
    >
      <span className="relative z-[1] inline-flex items-center gap-2.5">{children}</span>
    </button>
  );
}

/* ------------------------------------------------------------------------------------------------ */
/* LiquidSwitch — Press-hold-drag refractive liquid droplet toggle (snaps to closest side!)         */
/* ------------------------------------------------------------------------------------------------ */

interface LiquidSwitchProps {
  checked: boolean;
  onChange: () => void;
  ariaLabel: string;
  thumbIcon?: ReactNode;
}

export function LiquidSwitch({ checked, onChange, ariaLabel, thumbIcon }: LiquidSwitchProps) {
  const controlRef = useRef<HTMLSpanElement>(null);
  const refractRef = useRef<HTMLSpanElement>(null);
  const shadowRef = useRef<HTMLSpanElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const glassRef = useRef<GlassInstance | null>(null);

  const checkedRef = useRef(checked);
  checkedRef.current = checked;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const stateRef = useRef({ x: checked ? 1 : 0, v: 0, p: 0 });
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startVal: checked ? 1 : 0,
    currentVal: checked ? 1 : 0,
    suppressClick: false,
  });
  const xSpringRef = useRef<SpringInstance | null>(null);
  const pSpringRef = useRef<SpringInstance | null>(null);

  const renderSwitch = () => {
    const control = controlRef.current;
    const shadow = shadowRef.current;
    const thumb = thumbRef.current;
    if (!control || !shadow || !thumb) return;

    const { x, v, p } = stateRef.current;
    const speed = Math.min(1, Math.abs(v) * 0.2);
    const liquid = Math.max(p, speed);
    const stretch = Math.min(12, Math.abs(v) * 1.6);

    // Grows noticeably bigger into a clear liquid droplet when held or dragged
    const w = lerp(34, 56, liquid) + stretch;
    const h = lerp(24, 38, liquid) - stretch * 0.14;
    const left = 19 + 24 * x - w / 2;
    const top = 15 - h / 2;
    const r = h / 2;

    control.style.setProperty("--p", clamp(x, 0, 1).toFixed(3));
    glassRef.current?.update({
      x: left + 16,
      y: top + 16,
      width: w,
      height: h,
      radius: r,
      refraction: lerp(10, 17, liquid),
    });

    const placeNode = (node: HTMLElement) => {
      node.style.width = `${w}px`;
      node.style.height = `${h}px`;
      node.style.borderRadius = `${r}px`;
      node.style.transform = `translate(${left}px, ${top}px)`;
    };
    placeNode(thumb);
    placeNode(shadow);

    // Reveal the transparent optical liquid droplet when held or gliding
    thumb.style.opacity = String(1 - liquid * 0.96);
    shadow.style.opacity = String(0.28 + liquid * 0.72);
  };

  useEffect(() => {
    const refract = refractRef.current;
    if (!refract) return;

    glassRef.current = createGlass(refract, {
      clip: true,
      refraction: 14,
      bezel: 0.92,
      curvature: 3,
      chroma: 0.22,
      specular: 0.88,
      specularWidth: 1.8,
    });

    xSpringRef.current = createSpring(
      stateRef.current.x,
      (val, vel) => {
        stateRef.current.x = val;
        stateRef.current.v = vel;
        renderSwitch();
      },
      { stiffness: 380, damping: 26 }
    );

    pSpringRef.current = createSpring(
      0,
      (val) => {
        stateRef.current.p = val;
        renderSwitch();
      },
      { stiffness: 520, damping: 28 }
    );

    renderSwitch();

    return () => {
      xSpringRef.current?.stop();
      pSpringRef.current?.stop();
      glassRef.current?.destroy();
      glassRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!dragRef.current.active) {
      xSpringRef.current?.set(checked ? 1 : 0);
    }
  }, [checked]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const startVal = checkedRef.current ? 1 : 0;
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startVal,
      currentVal: startVal,
      suppressClick: false,
    };
    pSpringRef.current?.set(1);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 3) {
      dragRef.current.moved = true;
    }
    if (dragRef.current.moved) {
      // Allow slight rubber-band feel at edges (-0.06..1.06) while held
      const next = clamp(dragRef.current.startVal + dx / 26, -0.06, 1.06);
      dragRef.current.currentVal = next;
      xSpringRef.current?.set(next);
    }
  };

  const finishDrag = (e: ReactPointerEvent<HTMLButtonElement>, cancelled: boolean) => {
    if (!dragRef.current.active) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const { moved, currentVal } = dragRef.current;
    dragRef.current.active = false;
    pSpringRef.current?.set(0);

    if (cancelled) {
      xSpringRef.current?.set(checkedRef.current ? 1 : 0);
      return;
    }

    // Prevent trailing synthetic click from double-toggling; keyboard activation still uses onClick
    dragRef.current.suppressClick = true;

    if (moved) {
      const shouldBeChecked = currentVal >= 0.5;
      if (shouldBeChecked !== checkedRef.current) {
        onChangeRef.current();
      } else {
        xSpringRef.current?.set(checkedRef.current ? 1 : 0);
      }
    } else {
      onChangeRef.current();
    }
  };

  return (
    <span ref={controlRef} className="lg-switch-control">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={ariaLabel}
        onClick={() => {
          if (dragRef.current.suppressClick) {
            dragRef.current.suppressClick = false;
            return;
          }
          onChangeRef.current();
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => finishDrag(e, false)}
        onPointerCancel={(e) => finishDrag(e, true)}
        className="lg-switch-input"
      />
      <span aria-hidden="true" className="lg-switch-track" />
      <span ref={refractRef} aria-hidden="true" className="lg-switch-refract">
        <span className="lg-switch-fill" />
      </span>
      <span ref={shadowRef} aria-hidden="true" className="lg-lens-shadow" />
      <span ref={thumbRef} aria-hidden="true" className="lg-switch-thumb">
        {thumbIcon}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------------------------------------ */
/* LiquidSegmented — Hold, swell bigger, drag freely between buttons, release to snap to closest    */
/* ------------------------------------------------------------------------------------------------ */

export interface SegmentedOption<T extends string> {
  id: T;
  label: string;
}

interface LiquidSegmentedProps<T extends string> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
  size?: "sm" | "md";
  idPrefix?: string;
  panelPrefix?: string;
}

export function LiquidSegmented<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className = "",
  size = "md",
  idPrefix,
  panelPrefix,
}: LiquidSegmentedProps<T>) {
  const hostRef = useRef<HTMLDivElement>(null);
  const refractRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLSpanElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const glassRef = useRef<GlassInstance | null>(null);
  const springXRef = useRef<SpringInstance | null>(null);
  const springYRef = useRef<SpringInstance | null>(null);
  const springWRef = useRef<SpringInstance | null>(null);
  const springHRef = useRef<SpringInstance | null>(null);
  const springPRef = useRef<SpringInstance | null>(null);

  const optionsRef = useRef(options);
  optionsRef.current = options;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const activeIdx = Math.max(
    0,
    options.findIndex((o) => o.id === value)
  );
  const activeIdxRef = useRef(activeIdx);
  activeIdxRef.current = activeIdx;

  // Center-based coordinates (cx, cy, w, h) make hovering smoothly BETWEEN buttons effortless!
  const posRef = useRef({ cx: 40, cy: 20, w: 80, h: 36, vx: 0, p: 0 });
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    lastLocalX: 0,
    lastLocalY: 0,
    suppressClick: false,
  });

  const measureBtn = (idx: number) => {
    const btn = btnRefs.current[idx];
    if (!btn) return null;
    return {
      cx: btn.offsetLeft + btn.offsetWidth / 2,
      cy: btn.offsetTop + btn.offsetHeight / 2,
      w: btn.offsetWidth,
      h: btn.offsetHeight,
    };
  };

  const findClosestIndex = (localX: number, localY: number) => {
    let bestIdx = activeIdxRef.current;
    let bestDist = Infinity;
    btnRefs.current.forEach((btn, idx) => {
      if (!btn) return;
      const cx = btn.offsetLeft + btn.offsetWidth / 2;
      const cy = btn.offsetTop + btn.offsetHeight / 2;
      // Weight vertical row distance slightly stronger so multi-row wrapping feels intuitive
      const dx = localX - cx;
      const dy = (localY - cy) * 1.4;
      const dist = dx * dx + dy * dy;
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  };

  // Smoothly interpolate target pill width as the cursor glides between two buttons on the same row
  const widthAtPoint = (localX: number, localY: number) => {
    const btns = btnRefs.current.filter((b): b is HTMLButtonElement => b !== null);
    if (!btns.length) return { w: 80, h: 36, rowCy: localY };

    const closest = btns[findClosestIndex(localX, localY)] ?? btns[0];
    const rowCy = closest.offsetTop + closest.offsetHeight / 2;
    const sameRow = btns
      .filter((b) => Math.abs(b.offsetTop - closest.offsetTop) < 8)
      .sort((a, b) => a.offsetLeft - b.offsetLeft);

    if (sameRow.length < 2) {
      return { w: closest.offsetWidth, h: closest.offsetHeight, rowCy };
    }

    const centers = sameRow.map((b) => b.offsetLeft + b.offsetWidth / 2);
    let i = 0;
    while (i < centers.length - 2 && localX > centers[i + 1]) i++;
    const span = centers[i + 1] - centers[i] || 1;
    const f = clamp((localX - centers[i]) / span, 0, 1);
    return {
      w: lerp(sameRow[i].offsetWidth, sameRow[i + 1].offsetWidth, f),
      h: closest.offsetHeight,
      rowCy,
    };
  };

  const renderLens = () => {
    const shadow = shadowRef.current;
    const glass = glassRef.current;
    if (!shadow || !glass) return;

    const { cx, cy, w: baseW, h: baseH, vx, p } = posRef.current;
    const stretch = Math.min(18, Math.abs(vx) * 0.025);
    // Swell noticeably bigger when held (+18px wide, +12px tall) so it pops out like real Liquid Glass
    const w = Math.max(40, baseW + p * 18 + stretch);
    const h = Math.max(28, baseH + p * 12 - stretch * 0.1);
    const left = cx - w / 2;
    const top = cy - h / 2;
    const r = h / 2;

    glass.update({
      x: left + LENS_BLEED,
      y: top + LENS_BLEED,
      width: w,
      height: h,
      radius: r,
      refraction: lerp(10, 20, p),
      specular: lerp(0.8, 0.95, p),
    });

    shadow.style.width = `${w}px`;
    shadow.style.height = `${h}px`;
    shadow.style.borderRadius = `${r}px`;
    shadow.style.transform = `translate(${left}px, ${top}px)`;
  };

  const snapToIndex = (idx: number, immediate: boolean) => {
    const m = measureBtn(idx);
    if (!m) return;
    springXRef.current?.set(m.cx, { immediate });
    springYRef.current?.set(m.cy, { immediate });
    springWRef.current?.set(m.w, { immediate });
    springHRef.current?.set(m.h, { immediate });
  };

  const moveLensToPointer = (localX: number, localY: number) => {
    const host = hostRef.current;
    if (!host) return;
    const { w, h, rowCy } = widthAtPoint(localX, localY);
    const clampedX = clamp(localX, w * 0.38, Math.max(w * 0.38, host.clientWidth - w * 0.38));
    // Gently pull Y toward the hovered row while still reacting slightly to vertical mouse movement
    const blendedY = lerp(rowCy, clamp(localY, h / 2, Math.max(h / 2, host.clientHeight - h / 2)), 0.35);

    springXRef.current?.set(clampedX);
    springYRef.current?.set(blendedY);
    springWRef.current?.set(w);
    springHRef.current?.set(h);
  };

  useEffect(() => {
    const host = hostRef.current;
    const refract = refractRef.current;
    if (!host || !refract) return;

    glassRef.current = createGlass(refract, {
      clip: true,
      refraction: 12,
      bezel: 0.55,
      curvature: 3.5,
      chroma: 0.2,
      specular: 0.85,
      specularWidth: 1.8,
    });

    springXRef.current = createSpring(
      0,
      (val, vel) => {
        posRef.current.cx = val;
        posRef.current.vx = vel;
        renderLens();
      },
      { stiffness: 420, damping: 28 }
    );

    springYRef.current = createSpring(
      0,
      (val) => {
        posRef.current.cy = val;
        renderLens();
      },
      { stiffness: 420, damping: 28 }
    );

    springWRef.current = createSpring(
      80,
      (val) => {
        posRef.current.w = val;
        renderLens();
      },
      { stiffness: 420, damping: 30 }
    );

    springHRef.current = createSpring(
      36,
      (val) => {
        posRef.current.h = val;
        renderLens();
      },
      { stiffness: 420, damping: 30 }
    );

    springPRef.current = createSpring(
      0,
      (val) => {
        posRef.current.p = val;
        renderLens();
      },
      { stiffness: 520, damping: 28 }
    );

    const ro = new ResizeObserver(() => {
      if (!dragRef.current.active) snapToIndex(activeIdxRef.current, true);
    });
    ro.observe(host);
    snapToIndex(activeIdxRef.current, true);

    return () => {
      ro.disconnect();
      springXRef.current?.stop();
      springYRef.current?.stop();
      springWRef.current?.stop();
      springHRef.current?.stop();
      springPRef.current?.stop();
      glassRef.current?.destroy();
      glassRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    if (!dragRef.current.active) {
      snapToIndex(activeIdx, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdx]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const host = hostRef.current;
    if (!host) return;
    host.setPointerCapture(e.pointerId);
    const rect = host.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;

    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      lastLocalX: localX,
      lastLocalY: localY,
      suppressClick: false,
    };

    springPRef.current?.set(1);
    moveLensToPointer(localX, localY);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const host = hostRef.current;
    if (!host) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.hypot(dx, dy) > 4) {
      dragRef.current.moved = true;
    }
    const rect = host.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    dragRef.current.lastLocalX = localX;
    dragRef.current.lastLocalY = localY;
    moveLensToPointer(localX, localY);
  };

  const finishDrag = (e: ReactPointerEvent<HTMLDivElement>, cancelled: boolean) => {
    if (!dragRef.current.active) return;
    const host = hostRef.current;
    if (host?.hasPointerCapture(e.pointerId)) {
      host.releasePointerCapture(e.pointerId);
    }

    const { moved, lastLocalX, lastLocalY } = dragRef.current;
    dragRef.current.active = false;
    springPRef.current?.set(0);

    if (cancelled) {
      snapToIndex(activeIdxRef.current, false);
      return;
    }

    const closestIdx = findClosestIndex(lastLocalX, lastLocalY);
    const closestOpt = optionsRef.current[closestIdx];
    snapToIndex(closestIdx, false);

    if (moved) {
      dragRef.current.suppressClick = true;
    }
    if (closestOpt) {
      onChangeRef.current(closestOpt.id);
    }
  };

  const btnSizeClass =
    size === "sm"
      ? "text-xs sm:text-[13px] px-3.5 py-2"
      : "text-sm sm:text-[15px] px-5 py-2.5";

  return (
    <div
      ref={hostRef}
      role="tablist"
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => finishDrag(e, false)}
      onPointerCancel={(e) => finishDrag(e, true)}
      className={`lg-seg-track ${className}`}
    >
      {options.map((opt, idx) => {
        const selected = opt.id === value;
        return (
          <button
            key={opt.id}
            ref={(node) => {
              btnRefs.current[idx] = node;
            }}
            type="button"
            role="tab"
            id={idPrefix ? `${idPrefix}-${opt.id}` : undefined}
            aria-selected={selected}
            aria-controls={panelPrefix ? `${panelPrefix}-${opt.id}` : undefined}
            onClick={() => {
              if (dragRef.current.suppressClick) {
                dragRef.current.suppressClick = false;
                return;
              }
              onChange(opt.id);
            }}
            className={`lg-seg-btn font-secondary rounded-full whitespace-nowrap ${btnSizeClass}`}
          >
            {opt.label}
          </button>
        );
      })}

      {/* Refractive Sliding Crystal Glass Lens Overlay (with 12px bleed so held pill expands cleanly) */}
      <span ref={shadowRef} aria-hidden="true" className="lg-seg-lens-shadow" />
      <div ref={refractRef} aria-hidden="true" className="lg-seg-refract">
        {options.map((opt) => (
          <span
            key={opt.id}
            className={`lg-seg-btn lg-seg-btn--active font-secondary rounded-full whitespace-nowrap ${btnSizeClass}`}
          >
            {opt.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------ */
/* LiquidNavLinks — Hold, swell bigger, drag freely across navbar links, release to snap & scroll   */
/* ------------------------------------------------------------------------------------------------ */

interface NavLinkItem {
  readonly id: string;
  readonly label: string;
}

interface LiquidNavLinksProps {
  items: readonly NavLinkItem[];
  activeId: string;
}

export function LiquidNavLinks({ items, activeId }: LiquidNavLinksProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const refractRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const glassRef = useRef<GlassInstance | null>(null);
  const springXRef = useRef<SpringInstance | null>(null);
  const springWRef = useRef<SpringInstance | null>(null);
  const springPRef = useRef<SpringInstance | null>(null);

  const itemsRef = useRef(items);
  itemsRef.current = items;

  const currentIdx = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const targetIdx = hoverIdx ?? currentIdx;
  const targetIdxRef = useRef(targetIdx);
  targetIdxRef.current = targetIdx;

  const posRef = useRef({ cx: 48, w: 80, h: 32, vx: 0, p: 0 });
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    lastLocalX: 0,
    suppressClick: false,
  });

  const measureLink = (idx: number) => {
    const link = linkRefs.current[idx];
    if (!link) return null;
    return {
      cx: link.offsetLeft + link.offsetWidth / 2,
      cy: link.offsetTop + link.offsetHeight / 2,
      w: link.offsetWidth,
      h: link.offsetHeight,
    };
  };

  const findClosestIndex = (localX: number) => {
    let bestIdx = currentIdx;
    let bestDist = Infinity;
    linkRefs.current.forEach((link, idx) => {
      if (!link) return;
      const cx = link.offsetLeft + link.offsetWidth / 2;
      const d = Math.abs(localX - cx);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = idx;
      }
    });
    return bestIdx;
  };

  const widthAtX = (localX: number) => {
    const links = linkRefs.current.filter((a): a is HTMLAnchorElement => a !== null);
    if (!links.length) return 72;
    if (links.length < 2) return links[0].offsetWidth;
    const centers = links.map((a) => a.offsetLeft + a.offsetWidth / 2);
    let i = 0;
    while (i < centers.length - 2 && localX > centers[i + 1]) i++;
    const span = centers[i + 1] - centers[i] || 1;
    const f = clamp((localX - centers[i]) / span, 0, 1);
    return lerp(links[i].offsetWidth, links[i + 1].offsetWidth, f);
  };

  const renderLens = () => {
    const first = linkRefs.current[0];
    const shadow = shadowRef.current;
    const glass = glassRef.current;
    if (!first || !shadow || !glass) return;

    const { cx, w: baseW, vx, p } = posRef.current;
    const stretch = Math.min(18, Math.abs(vx) * 0.028);
    // Swells noticeably bigger when held & dragged between nav items
    const w = Math.max(44, baseW + p * 18 + stretch);
    const h = Math.max(28, first.offsetHeight + p * 12 - stretch * 0.1);
    const left = cx - w / 2;
    const top = first.offsetTop + (first.offsetHeight - h) / 2;
    const r = h / 2;

    glass.update({
      x: left + LENS_BLEED,
      y: top + LENS_BLEED,
      width: w,
      height: h,
      radius: r,
      refraction: lerp(10, 20, p),
      specular: lerp(0.82, 0.96, p),
    });

    shadow.style.width = `${w}px`;
    shadow.style.height = `${h}px`;
    shadow.style.borderRadius = `${r}px`;
    shadow.style.transform = `translate(${left}px, ${top}px)`;
  };

  const moveTo = (idx: number, immediate: boolean) => {
    const m = measureLink(idx);
    if (!m) return;
    springXRef.current?.set(m.cx, { immediate });
    springWRef.current?.set(m.w, { immediate });
  };

  const moveLensToX = (localX: number) => {
    const host = hostRef.current;
    if (!host) return;
    const w = widthAtX(localX);
    const clampedX = clamp(localX, w * 0.38, Math.max(w * 0.38, host.clientWidth - w * 0.38));
    springXRef.current?.set(clampedX);
    springWRef.current?.set(w);
  };

  useEffect(() => {
    const host = hostRef.current;
    const refract = refractRef.current;
    if (!host || !refract) return;

    glassRef.current = createGlass(refract, {
      clip: true,
      refraction: 12,
      bezel: 0.62,
      curvature: 3,
      chroma: 0.18,
      specular: 0.85,
      specularWidth: 1.8,
    });

    springXRef.current = createSpring(
      0,
      (val, vel) => {
        posRef.current.cx = val;
        posRef.current.vx = vel;
        renderLens();
      },
      { stiffness: 400, damping: 27 }
    );

    springWRef.current = createSpring(
      80,
      (val) => {
        posRef.current.w = val;
        renderLens();
      },
      { stiffness: 420, damping: 30 }
    );

    springPRef.current = createSpring(
      0,
      (val) => {
        posRef.current.p = val;
        renderLens();
      },
      { stiffness: 520, damping: 28 }
    );

    const ro = new ResizeObserver(() => {
      if (!dragRef.current.active) moveTo(targetIdxRef.current, true);
    });
    ro.observe(host);
    moveTo(targetIdxRef.current, true);

    return () => {
      ro.disconnect();
      springXRef.current?.stop();
      springWRef.current?.stop();
      springPRef.current?.stop();
      glassRef.current?.destroy();
      glassRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!dragRef.current.active) {
      moveTo(targetIdx, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetIdx]);

  // Clear parked hover highlight whenever the user scrolls so the glass pill always tracks the active section
  useEffect(() => {
    const clearHoverOnScroll = () => {
      if (!dragRef.current.active) setHoverIdx(null);
    };
    window.addEventListener("scroll", clearHoverOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", clearHoverOnScroll);
  }, []);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const host = hostRef.current;
    if (!host) return;
    host.setPointerCapture(e.pointerId);
    const rect = host.getBoundingClientRect();
    const localX = e.clientX - rect.left;

    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      lastLocalX: localX,
      suppressClick: false,
    };

    springPRef.current?.set(1);
    moveLensToX(localX);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const host = hostRef.current;
    if (!host) return;
    if (Math.abs(e.clientX - dragRef.current.startX) > 4) {
      dragRef.current.moved = true;
    }
    const rect = host.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    dragRef.current.lastLocalX = localX;
    moveLensToX(localX);
  };

  const finishDrag = (e: ReactPointerEvent<HTMLDivElement>, cancelled: boolean) => {
    if (!dragRef.current.active) return;
    const host = hostRef.current;
    if (host?.hasPointerCapture(e.pointerId)) {
      host.releasePointerCapture(e.pointerId);
    }

    const { lastLocalX } = dragRef.current;
    dragRef.current.active = false;
    springPRef.current?.set(0);
    setHoverIdx(null);

    if (cancelled) {
      moveTo(currentIdx, false);
      return;
    }

    const closestIdx = findClosestIndex(lastLocalX);
    const closestItem = itemsRef.current[closestIdx];
    moveTo(closestIdx, false);

    // Always suppress trailing native anchor jump after pointerup handles smooth scrolling
    dragRef.current.suppressClick = true;
    if (closestItem) {
      const targetEl = document.getElementById(closestItem.id);
      targetEl?.scrollIntoView({ behavior: "smooth" });
      if (window.location.hash !== `#${closestItem.id}`) {
        window.history.replaceState(null, "", `#${closestItem.id}`);
      }
    }
  };

  return (
    <div
      ref={hostRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => finishDrag(e, false)}
      onPointerCancel={(e) => finishDrag(e, true)}
      onPointerLeave={() => {
        if (!dragRef.current.active) setHoverIdx(null);
      }}
      className="hidden lg:inline-flex lg-nav-track relative items-center gap-0.5 rounded-full p-1 bg-[var(--bg-inset)]/55 border border-[var(--rule-subtle)]"
    >
      {items.map((item, idx) => (
        <a
          key={item.id}
          ref={(node) => {
            linkRefs.current[idx] = node;
          }}
          href={`#${item.id}`}
          draggable={false}
          aria-current={item.id === activeId ? "page" : undefined}
          onPointerEnter={() => {
            if (!dragRef.current.active) setHoverIdx(idx);
          }}
          onFocus={() => setHoverIdx(idx)}
          onBlur={() => setHoverIdx(null)}
          onClick={(e) => {
            if (dragRef.current.suppressClick) {
              e.preventDefault();
              dragRef.current.suppressClick = false;
            }
          }}
          className="relative z-[2] font-secondary text-[13px] tracking-wide px-3.5 py-1.5 rounded-full text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap select-none"
        >
          {item.label}
        </a>
      ))}

      <span ref={shadowRef} aria-hidden="true" className="lg-nav-lens-shadow" />
      <div ref={refractRef} aria-hidden="true" className="lg-nav-refract">
        {items.map((item) => (
          <span
            key={item.id}
            className="font-secondary text-[13px] tracking-wide px-3.5 py-1.5 rounded-full text-[var(--lg-lens-ink)] whitespace-nowrap select-none"
          >
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------ */
/* LiquidMenuPopup — liquidglass.dev <lg-menu>-style spring dropdown + refractive sliding highlight */
/* ------------------------------------------------------------------------------------------------ */

interface LiquidMenuPopupProps {
  open: boolean;
  items: readonly NavLinkItem[];
  activeId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
}

export function LiquidMenuPopup({
  open,
  items,
  activeId,
  onSelect,
  onClose,
}: LiquidMenuPopupProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const refractRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const glassRef = useRef<GlassInstance | null>(null);

  const openSpringRef = useRef<SpringInstance | null>(null);
  const springXRef = useRef<SpringInstance | null>(null);
  const springYRef = useRef<SpringInstance | null>(null);
  const springWRef = useRef<SpringInstance | null>(null);
  const springHRef = useRef<SpringInstance | null>(null);
  const springPRef = useRef<SpringInstance | null>(null);

  const openRef = useRef(open);
  openRef.current = open;
  const itemsRef = useRef(items);
  itemsRef.current = items;
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const activeIdx = Math.max(
    0,
    items.findIndex((i) => i.id === activeId)
  );
  const activeIdxRef = useRef(activeIdx);
  activeIdxRef.current = activeIdx;

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const targetIdx = hoveredIdx ?? activeIdx;
  const targetIdxRef = useRef(targetIdx);
  targetIdxRef.current = targetIdx;

  const posRef = useRef({ cx: 60, cy: 20, w: 120, h: 40, vx: 0, p: 0 });
  const dragRef = useRef({
    active: false,
    lastLocalX: 0,
    lastLocalY: 0,
    suppressClick: false,
  });

  const measureItem = (idx: number) => {
    const el = itemRefs.current[idx];
    if (!el) return null;
    return {
      cx: el.offsetLeft + el.offsetWidth / 2,
      cy: el.offsetTop + el.offsetHeight / 2,
      w: el.offsetWidth,
      h: el.offsetHeight,
    };
  };

  const findClosestIndex = (localX: number, localY: number) => {
    let bestIdx = activeIdxRef.current;
    let bestDist = Infinity;
    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const cx = el.offsetLeft + el.offsetWidth / 2;
      const cy = el.offsetTop + el.offsetHeight / 2;
      const dx = localX - cx;
      const dy = localY - cy;
      const dist = dx * dx + dy * dy;
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  };

  const renderLens = () => {
    const shadow = shadowRef.current;
    const glass = glassRef.current;
    if (!shadow || !glass) return;

    const { cx, cy, w: baseW, h: baseH, vx, p } = posRef.current;
    const stretch = Math.min(12, Math.abs(vx) * 0.02);
    const w = Math.max(48, baseW + p * 14 + stretch);
    const h = Math.max(32, baseH + p * 8 - stretch * 0.08);
    const left = cx - w / 2;
    const top = cy - h / 2;
    const r = h / 2;

    glass.update({
      x: left + LENS_BLEED,
      y: top + LENS_BLEED,
      width: w,
      height: h,
      radius: r,
      refraction: lerp(10, 18, p),
      specular: lerp(0.82, 0.96, p),
    });

    shadow.style.width = `${w}px`;
    shadow.style.height = `${h}px`;
    shadow.style.borderRadius = `${r}px`;
    shadow.style.transform = `translate(${left}px, ${top}px)`;
  };

  const snapToIndex = (idx: number, immediate: boolean) => {
    const m = measureItem(idx);
    if (!m) return;
    springXRef.current?.set(m.cx, { immediate });
    springYRef.current?.set(m.cy, { immediate });
    springWRef.current?.set(m.w, { immediate });
    springHRef.current?.set(m.h, { immediate });
  };

  useEffect(() => {
    const panel = panelRef.current;
    const grid = gridRef.current;
    const refract = refractRef.current;
    if (!panel || !grid || !refract) return;

    glassRef.current = createGlass(refract, {
      clip: true,
      refraction: 11,
      bezel: 0.55,
      curvature: 3,
      chroma: 0.16,
      specular: 0.84,
      specularWidth: 1.6,
    });

    openSpringRef.current = createSpring(
      0,
      (val) => {
        const clamped = clamp(val, 0, 1.06);
        panel.style.opacity = String(clamp(val, 0, 1));
        const sx = lerp(0.88, 1, clamped);
        const sy = lerp(0.68, 1, clamped);
        const ty = lerp(-12, 0, clamped);
        panel.style.transform = `translateY(${ty.toFixed(2)}px) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
        if (val <= 0.004 && !openRef.current) {
          panel.hidden = true;
        }
      },
      { stiffness: 460, damping: 29 }
    );

    springXRef.current = createSpring(
      0,
      (val, vel) => {
        posRef.current.cx = val;
        posRef.current.vx = vel;
        renderLens();
      },
      { stiffness: 460, damping: 30 }
    );

    springYRef.current = createSpring(
      0,
      (val) => {
        posRef.current.cy = val;
        renderLens();
      },
      { stiffness: 460, damping: 30 }
    );

    springWRef.current = createSpring(
      120,
      (val) => {
        posRef.current.w = val;
        renderLens();
      },
      { stiffness: 460, damping: 32 }
    );

    springHRef.current = createSpring(
      40,
      (val) => {
        posRef.current.h = val;
        renderLens();
      },
      { stiffness: 460, damping: 32 }
    );

    springPRef.current = createSpring(
      0,
      (val) => {
        posRef.current.p = val;
        renderLens();
      },
      { stiffness: 520, damping: 28 }
    );

    const ro = new ResizeObserver(() => {
      if (openRef.current && !dragRef.current.active) {
        snapToIndex(targetIdxRef.current, true);
      }
    });
    ro.observe(grid);

    panel.hidden = true;

    return () => {
      ro.disconnect();
      openSpringRef.current?.stop();
      springXRef.current?.stop();
      springYRef.current?.stop();
      springWRef.current?.stop();
      springHRef.current?.stop();
      springPRef.current?.stop();
      glassRef.current?.destroy();
      glassRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    if (open) {
      panel.hidden = false;
      setHoveredIdx(null);
      window.requestAnimationFrame(() => {
        snapToIndex(activeIdxRef.current, true);
        glassRef.current?.flush();
      });
      openSpringRef.current?.set(1);
    } else {
      openSpringRef.current?.set(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (open && !dragRef.current.active) {
      snapToIndex(targetIdx, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetIdx, open]);

  // Close cleanly on Escape key or outside click
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    const onDocPointerDown = (e: PointerEvent) => {
      const panel = panelRef.current;
      const header = panel?.closest("header");
      if (header && !header.contains(e.target as Node)) {
        onCloseRef.current();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onDocPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onDocPointerDown);
    };
  }, [open]);

  const moveLensToPointer = (localX: number, localY: number) => {
    const grid = gridRef.current;
    if (!grid) return;
    const closest = measureItem(findClosestIndex(localX, localY));
    const w = closest?.w ?? 120;
    const h = closest?.h ?? 40;
    const cx = clamp(localX, w * 0.35, Math.max(w * 0.35, grid.clientWidth - w * 0.35));
    const cy = clamp(localY, h * 0.45, Math.max(h * 0.45, grid.clientHeight - h * 0.45));
    springXRef.current?.set(cx);
    springYRef.current?.set(cy);
    springWRef.current?.set(w);
    springHRef.current?.set(h);
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const grid = gridRef.current;
    if (!grid) return;
    grid.setPointerCapture(e.pointerId);
    const rect = grid.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;

    dragRef.current = {
      active: true,
      lastLocalX: localX,
      lastLocalY: localY,
      suppressClick: false,
    };

    springPRef.current?.set(1);
    moveLensToPointer(localX, localY);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const grid = gridRef.current;
    if (!grid) return;
    const rect = grid.getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const localY = e.clientY - rect.top;
    dragRef.current.lastLocalX = localX;
    dragRef.current.lastLocalY = localY;
    moveLensToPointer(localX, localY);
  };

  const finishDrag = (e: ReactPointerEvent<HTMLDivElement>, cancelled: boolean) => {
    if (!dragRef.current.active) return;
    const grid = gridRef.current;
    if (grid?.hasPointerCapture(e.pointerId)) {
      grid.releasePointerCapture(e.pointerId);
    }

    const { lastLocalX, lastLocalY } = dragRef.current;
    dragRef.current.active = false;
    springPRef.current?.set(0);

    if (cancelled) {
      snapToIndex(activeIdxRef.current, false);
      return;
    }

    const closestIdx = findClosestIndex(lastLocalX, lastLocalY);
    const closestItem = itemsRef.current[closestIdx];
    snapToIndex(closestIdx, false);
    dragRef.current.suppressClick = true;

    if (closestItem) {
      onSelectRef.current(closestItem.id);
    }
  };

  return (
    <div
      ref={panelRef}
      role="menu"
      aria-label="Mobile Navigation"
      className="lg:hidden mt-2.5 lg-panel lg-panel--dropdown lg-menu-popup rounded-[28px] p-3"
    >
      <div
        ref={gridRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => finishDrag(e, false)}
        onPointerCancel={(e) => finishDrag(e, true)}
        onPointerLeave={() => {
          if (!dragRef.current.active) setHoveredIdx(null);
        }}
        className="lg-menu-grid relative grid grid-cols-2 gap-1.5"
      >
        {items.map((item, idx) => (
          <a
            key={item.id}
            ref={(node) => {
              itemRefs.current[idx] = node;
            }}
            href={`#${item.id}`}
            role="menuitem"
            draggable={false}
            aria-current={item.id === activeId ? "page" : undefined}
            onPointerEnter={() => {
              if (!dragRef.current.active) setHoveredIdx(idx);
            }}
            onFocus={() => setHoveredIdx(idx)}
            onBlur={() => setHoveredIdx(null)}
            onClick={(e) => {
              if (dragRef.current.suppressClick) {
                e.preventDefault();
                dragRef.current.suppressClick = false;
                return;
              }
              e.preventDefault();
              onSelect(item.id);
            }}
            className="relative z-[2] font-secondary text-sm px-4 py-2.5 rounded-full text-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors select-none"
          >
            {item.label}
          </a>
        ))}

        {/* Refractive Sliding Crystal Highlight (identical to liquidglass.dev <lg-menu>) */}
        <span ref={shadowRef} aria-hidden="true" className="lg-menu-lens-shadow" />
        <div ref={refractRef} aria-hidden="true" className="lg-menu-refract">
          {items.map((item) => (
            <span
              key={item.id}
              className="font-secondary text-sm px-4 py-2.5 rounded-full text-center text-[var(--lg-lens-ink)] select-none"
            >
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

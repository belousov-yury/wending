import { ReactNode, useEffect, useRef } from "react";

export default function ParallaxScene({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (prefersReducedMotion) return;

    const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-parallax-speed]"));
    if (layers.length === 0) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY || 0;
        for (const layer of layers) {
          const speed = Number(layer.dataset.parallaxSpeed || 0);
          const offset = y * speed;
          layer.style.transform = `translate3d(0, ${offset}px, 0)`;
        }
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={rootRef} className="parallaxScene" aria-hidden="true">
      {children}
    </div>
  );
}


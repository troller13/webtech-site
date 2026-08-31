"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Gates expensive work (mounting a Canvas, running its render loop) to when
 * the element is actually near the viewport, so off-screen 3D scenes don't
 * keep costing GPU/CPU time as more of them get added to a page.
 */
export function useInView<T extends HTMLElement>(rootMargin = "200px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, inView } as const;
}

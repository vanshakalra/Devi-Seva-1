import { useEffect, useRef, useState } from 'react';

/** True once the element has entered the viewport (stays true), or live visibility when `once` is false. */
export function useInView<T extends Element>(opts: { once?: boolean; threshold?: number } = {}) {
  const { once = true, threshold = 0.25 } = opts;
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, threshold]);

  return [ref, inView] as const;
}

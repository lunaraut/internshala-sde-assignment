import { useEffect, useRef, useState } from 'react';

/**
 * Infinite scroll over a static array. Returns a slice of `items` plus a
 * sentinel ref that should be attached to a DOM node at the bottom of the
 * list; when it intersects the viewport, the visible count grows by `step`.
 */
export function useInfiniteScroll(items, step = 10) {
  const [visibleCount, setVisibleCount] = useState(step);
  const sentinelRef = useRef(null);

  // Reset when the underlying list shrinks (e.g. filter applied)
  useEffect(() => {
    setVisibleCount(step);
  }, [items, step]);

  useEffect(() => {
    if (!sentinelRef.current) return undefined;
    const node = sentinelRef.current;
    const obs = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setVisibleCount((c) => Math.min(c + step, items.length));
        }
      },
      { rootMargin: '200px' },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [items.length, step]);

  return {
    visible: items.slice(0, visibleCount),
    hasMore: visibleCount < items.length,
    sentinelRef,
  };
}

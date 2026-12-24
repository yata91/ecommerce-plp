"use client";

import { useEffect, useRef } from "react";

export function useInfiniteScroll(onLoadMore: () => void, enabled: boolean) {
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !enabled) return;

    let locked = false;
    let cooldownTimer: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || locked) return;

        locked = true;
        onLoadMore();

        cooldownTimer = setTimeout(() => {
          locked = false;
        }, 300);
      },
      { rootMargin: "240px 0px" }
    );

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
      if (cooldownTimer) clearTimeout(cooldownTimer);
    };
  }, [enabled, onLoadMore]);

  return sentinelRef;
}

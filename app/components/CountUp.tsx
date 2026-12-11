"use client";

import { useEffect, useRef, useState } from "react";

function formatCompactCount(value: number) {
  if (value >= 1_000_000) {
    return `${Number((value / 1_000_000).toPrecision(3))}M`;
  }
  if (value >= 1_000) {
    return `${Number((value / 1_000).toPrecision(3))}k`;
  }
  return value.toLocaleString("en-US");
}

export default function CountUp({ value }: { value: number }) {
  const [count, setCount] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const duration = 1100;
        const startedAt = performance.now();
        setCount(0);

        const update = (now: number) => {
          const progress = Math.min((now - startedAt) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          setCount(Math.round(value * eased));
          if (progress < 1) frame = requestAnimationFrame(update);
        };

        frame = requestAnimationFrame(update);
      },
      { threshold: 0.35 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} aria-hidden="true">
      {formatCompactCount(count)}
    </span>
  );
}

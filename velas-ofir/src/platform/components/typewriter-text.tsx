"use client";

import { useEffect, useState } from "react";

export function TypewriterText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const [visibleText, setVisibleText] = useState(text);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (reducedMotion.matches) return;

    let index = 0;
    let timeout: ReturnType<typeof setTimeout>;
    let cancelled = false;
    const typeNext = () => {
      if (cancelled) return;
      index += 1;
      setVisibleText(text.slice(0, index));
      if (index < text.length) {
        timeout = setTimeout(typeNext, 55 + Math.random() * 45);
      }
    };

    setVisibleText("");
    timeout = setTimeout(typeNext, 250);
    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [text]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span className={className} aria-hidden="true">
        {visibleText}
        <span className="workshop-typewriter-cursor" />
      </span>
    </>
  );
}

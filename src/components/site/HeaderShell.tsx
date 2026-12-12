"use client";

import { useEffect, useState, type ReactNode } from "react";

/** S2A: header trong suốt viền, hiện đường viền khi trang đã cuộn. */
export function HeaderShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      data-scrolled={scrolled || undefined}
      className="sticky top-0 z-50 border-b border-transparent bg-white/85 backdrop-blur-md backdrop-saturate-[1.8] transition-[border-color] duration-200 data-scrolled:border-line motion-reduce:transition-none"
    >
      {children}
    </header>
  );
}

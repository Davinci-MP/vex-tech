"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CONTACT_HREF, NAV_ITEMS } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { IconArrowRight, IconClose, IconMenu } from "@/components/ui/icons";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 820px)");
    const onChange = () => {
      if (desktop.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="min-[820px]:hidden"
      onBlur={(event) => {
        const next = event.relatedTarget as Node | null;
        if (next && !rootRef.current?.contains(next)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="inline-flex size-11 items-center justify-center rounded-xl border border-line bg-white text-ink transition-[scale,background-color] duration-150 ease-[var(--ease-out)] hover:bg-brand-tint motion-safe:active:scale-[0.95]"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Đóng menu" : "Mở menu"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <IconClose className="size-6" /> : <IconMenu className="size-6" />}
      </button>

      {open ? (
        <div
          id={panelId}
          className="menu-enter absolute inset-x-0 top-full border-y border-line bg-white px-5 pb-6 pt-2 shadow-raised sm:px-8"
        >
          <nav aria-label="Điều hướng chính">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="flex min-h-12 items-center border-b border-line font-ui text-[1.0625rem] text-ink"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ButtonLink href={CONTACT_HREF} className="mt-5 w-full">
            Nhận tư vấn
            <IconArrowRight className="size-4" />
          </ButtonLink>
        </div>
      ) : null}
    </div>
  );
}

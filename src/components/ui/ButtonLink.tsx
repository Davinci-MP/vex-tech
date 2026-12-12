import type { ReactNode } from "react";
import { IconExternal } from "./icons";

type ButtonLinkProps = {
  href: string;
  variant?: "primary" | "secondary" | "inverse";
  size?: "md" | "sm";
  external?: boolean;
  children: ReactNode;
  className?: string;
};

// Theo S2A: primary có bóng màu brand, nhấc 1px khi hover; secondary là nút "ghost" viền nhạt.
const variants = {
  primary:
    "bg-brand-deep text-white shadow-cta hover:bg-brand-hover hover:shadow-cta-hover motion-safe:hover:-translate-y-px",
  secondary:
    "border border-line bg-white text-brand-deep hover:border-brand hover:bg-brand-tint",
  inverse: "bg-white text-brand-deep hover:bg-brand-light",
};

// Vùng chạm: md 48px, sm 40px (tối thiểu theo F3.1 handoff).
const sizes = {
  md: "min-h-12 px-[1.375rem] text-[0.9375rem]",
  sm: "min-h-10 px-[1.125rem] text-sm",
};

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  external = false,
  children,
  className = "",
}: ButtonLinkProps) {
  const classes = `group/btn inline-flex items-center justify-center gap-2 rounded-full font-ui font-medium transition-[translate,scale,background-color,border-color,box-shadow] duration-200 ease-[var(--ease-out)] motion-safe:active:scale-[0.97] [&_svg]:transition-transform [&_svg]:duration-200 motion-safe:hover:[&_svg]:translate-x-[3px] ${variants[variant]} ${sizes[size]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
        <IconExternal className="size-4" />
        <span className="sr-only"> (mở trang Facebook chính thức trong tab mới)</span>
      </a>
    );
  }

  return (
    <a href={href} className={classes}>
      {children}
    </a>
  );
}

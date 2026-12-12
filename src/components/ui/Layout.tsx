import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

// S2A: eyebrow dùng font display 13px, giãn chữ .08em.
export const eyebrowClass =
  "font-sans text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-brand-deep";

// S2A: clamp(30px, 4.2vw, 48px), line-height 1.12.
export const sectionTitleClass =
  "text-balance text-[clamp(1.875rem,4.2vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em]";

export const cardTitleClass =
  "text-xl font-semibold leading-tight tracking-[-0.02em] text-ink";

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  className = "",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  id: string;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className={eyebrowClass}>{eyebrow}</p>
      <h2 id={id} className={`mt-4 text-ink ${sectionTitleClass}`}>
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-[60ch] text-pretty text-[1.03125rem] leading-[1.65] text-body sm:text-lg sm:leading-[1.65]">
          {description}
        </p>
      ) : null}
    </div>
  );
}

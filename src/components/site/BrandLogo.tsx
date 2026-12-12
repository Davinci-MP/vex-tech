import Image from "next/image";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/vex-tech-mark.png"
      alt=""
      width={320}
      height={218}
      sizes="64px"
      className={`h-auto ${className}`}
    />
  );
}

// Web copy of the transparent logo, cropped to its visible bounds.
export function BrandLogoFull({
  className = "",
  alt = "VEX Tech",
  sizes = "112px",
  eager = false,
}: {
  className?: string;
  alt?: string;
  sizes?: string;
  eager?: boolean;
}) {
  return (
    <Image
      src="/images/vex-tech-logo-web.png"
      alt={alt}
      width={480}
      height={432}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={`w-auto ${className}`}
    />
  );
}

// S2A: ký hiệu X + chữ "VEX Tech" và dòng "BUILD SMARTER" (ẩn dưới 640px).
export function BrandWordmark({ eager = false }: { eager?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Image
        src="/images/vex-tech-mark.png"
        alt=""
        width={320}
        height={218}
        sizes="48px"
        loading={eager ? "eager" : "lazy"}
        className="h-8 w-auto"
      />
      <span className="whitespace-nowrap font-sans text-[1.1875rem] font-bold leading-none tracking-[-0.01em] text-ink">
        VEX Tech
        <small className="mt-1 hidden text-[0.625rem] font-medium tracking-[0.28em] text-brand-deep sm:block">
          BUILD SMARTER
        </small>
      </span>
    </span>
  );
}

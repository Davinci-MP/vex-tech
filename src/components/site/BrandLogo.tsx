import Image from "next/image";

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

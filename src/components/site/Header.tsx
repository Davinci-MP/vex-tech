import { CONTACT_HREF, NAV_ITEMS } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Layout";
import { IconArrowRight } from "@/components/ui/icons";
import { BrandWordmark } from "./BrandLogo";
import { HeaderShell } from "./HeaderShell";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <HeaderShell>
      <Container className="flex h-[4.25rem] items-center justify-between gap-6">
        <a
          href="#top"
          className="flex min-h-11 items-center rounded-lg"
          aria-label="VEX Tech, về đầu trang"
        >
          <BrandWordmark eager />
        </a>

        <nav aria-label="Điều hướng chính" className="hidden min-[820px]:block">
          <ul className="flex items-center gap-1 min-[1100px]:gap-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center whitespace-nowrap px-2.5 font-ui text-[0.90625rem] text-body transition-colors duration-200 hover:text-brand-deep motion-reduce:transition-none min-[1100px]:px-3"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden min-[820px]:block">
          <ButtonLink href={CONTACT_HREF} size="sm" className="whitespace-nowrap">
            Nhận tư vấn
            <IconArrowRight className="size-4" />
          </ButtonLink>
        </div>

        <MobileNav />
      </Container>
    </HeaderShell>
  );
}

import { CONTACT_HREF, FACEBOOK_URL, NAV_ITEMS, SERVICE_NAMES } from "@/lib/site";
import { Container } from "@/components/ui/Layout";
import { IconExternal } from "@/components/ui/icons";
import { BrandWordmark } from "./BrandLogo";

const headingClass =
  "mb-2 font-sans text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-ink-3";

const linkClass =
  "inline-flex min-h-10 items-center gap-1.5 font-ui text-[0.90625rem] text-body transition-colors duration-200 hover:text-brand-deep motion-reduce:transition-none";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <Container className="pb-9 pt-16">
        <div className="grid gap-10 min-[640px]:grid-cols-2 min-[1100px]:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <BrandWordmark />
            <p className="mt-[1.125rem] max-w-[36ch] font-ui text-[0.90625rem] leading-6 text-body">
              Giải pháp AI Automation, phần mềm theo yêu cầu và tích hợp hệ
              thống cho doanh nghiệp Việt Nam.
            </p>
          </div>

          <div>
            <h2 className={headingClass}>Giải pháp</h2>
            <ul>
              {SERVICE_NAMES.map((name) => (
                <li key={name}>
                  <a href="#giai-phap" className={linkClass}>
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Điều hướng chân trang">
            <h2 className={headingClass}>Khám phá</h2>
            <ul>
              {NAV_ITEMS.filter((item) => item.href !== "#giai-phap").map(
                (item) => (
                  <li key={item.href}>
                    <a href={item.href} className={linkClass}>
                      {item.label}
                    </a>
                  </li>
                ),
              )}
              <li>
                <a href={CONTACT_HREF} className={linkClass}>
                  Liên hệ
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className={headingClass}>Liên hệ</h2>
            <ul>
              <li>
                <a
                  href={FACEBOOK_URL}
                  className={linkClass}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook Page
                  <IconExternal className="size-4" />
                  <span className="sr-only"> (mở trong tab mới)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-line pt-6 font-ui text-[0.8125rem] text-ink-3">
          <p>© VEX Tech. Bảo lưu mọi quyền.</p>
          <p>Build Smarter. Grow Faster.</p>
        </div>
      </Container>
    </footer>
  );
}

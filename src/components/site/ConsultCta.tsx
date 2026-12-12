import { FACEBOOK_URL } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container, eyebrowClass } from "@/components/ui/Layout";
import { IconCheck } from "@/components/ui/icons";

// Bố cục theo S2A. Biểu mẫu của prototype chưa có nơi nhận dữ liệu, nên khối bên phải
// dẫn tới Fanpage chính thức thay vì một form "giả gửi".
const talkingPoints = [
  "Quy trình hoặc công việc bạn muốn cải thiện",
  "Công cụ, phần mềm đội ngũ đang sử dụng",
  "Lĩnh vực quan tâm: AI Automation, phần mềm, quản trị hay tích hợp",
];

export function ConsultCta() {
  return (
    <section
      id="lien-he"
      aria-labelledby="cta-title"
      className="bg-white pb-20 pt-6 min-[820px]:pb-28"
    >
      <Container>
        <div className="relative grid items-center gap-9 overflow-hidden rounded-3xl border border-line bg-brand-light px-5 py-8 min-[640px]:rounded-[2rem] min-[640px]:px-8 min-[640px]:py-11 min-[1100px]:grid-cols-2 min-[1100px]:gap-14 min-[1100px]:p-16">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-[7.5rem] -top-[7.5rem] size-[22.5rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-brand)_22%,transparent),transparent)]"
          />

          <div className="relative min-w-0">
            <p className={eyebrowClass}>Tư vấn</p>
            <h2
              id="cta-title"
              className="mt-3.5 text-balance text-[clamp(1.75rem,3.6vw,2.625rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink"
            >
              Bắt đầu bằng một cuộc trò chuyện về quy trình của bạn.
            </h2>
            <p className="mt-4 max-w-[46ch] text-pretty text-base leading-relaxed text-body min-[640px]:text-[1.0625rem]">
              Cho chúng tôi biết bạn đang gặp vấn đề gì. Chúng tôi sẽ đề xuất
              hướng giải quyết và các bước đầu tiên, không ràng buộc.
            </p>
          </div>

          <div className="relative min-w-0 rounded-[1.375rem] bg-white p-5 shadow-raised min-[640px]:p-7">
            <h3 className="font-sans text-lg font-semibold text-ink">
              Nhắn tin qua Fanpage chính thức
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-body">
              Để buổi trao đổi đầu tiên hiệu quả, bạn có thể cho biết:
            </p>
            <ul className="mt-4 grid gap-2.5">
              {talkingPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[0.9375rem] leading-relaxed text-ink"
                >
                  <IconCheck className="mt-1 size-[0.9375rem] shrink-0 text-brand" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <ButtonLink href={FACEBOOK_URL} external className="mt-6 w-full">
              Nhắn tin tư vấn
            </ButtonLink>
            <p className="mt-3 font-ui text-[0.78125rem] leading-normal text-ink-3">
              Hiện VEX Tech nhận yêu cầu tư vấn qua Fanpage chính thức trên
              Facebook.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

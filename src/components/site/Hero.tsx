import type { CSSProperties, ComponentType } from "react";
import { CONTACT_HREF, DEMO_HREF } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Layout";
import {
  IconArrowRight,
  IconInbox,
  IconPlay,
  IconShield,
  IconSpark,
  IconUsers,
} from "@/components/ui/icons";

type Status = "ok" | "run" | "wait";

const statusClass: Record<Status, string> = {
  ok: "bg-ok-soft text-ok",
  run: "bg-brand-light text-brand-deep",
  wait: "bg-warn-soft text-warn",
};

const flowRows: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  text: string;
  status: Status;
  statusLabel: string;
}[] = [
  {
    icon: IconInbox,
    title: "Yêu cầu mới từ biểu mẫu",
    text: "Kích hoạt quy trình",
    status: "ok",
    statusLabel: "Hoàn tất",
  },
  {
    icon: IconSpark,
    title: "AI phân loại và tóm tắt",
    text: "Gán nhóm, mức ưu tiên",
    status: "run",
    statusLabel: "Đang chạy",
  },
  {
    icon: IconUsers,
    title: "Người phụ trách xác nhận",
    text: "Duyệt trước khi gửi đi",
    status: "wait",
    statusLabel: "Chờ duyệt",
  },
];

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

const iconTileClass =
  "grid size-[2.125rem] shrink-0 place-items-center rounded-[10px] bg-brand-light text-brand-deep";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-x-clip bg-[radial-gradient(56rem_32rem_at_85%_10%,color-mix(in_srgb,var(--color-brand)_13%,transparent),transparent_60%)]"
    >
      <Container className="grid items-center gap-12 pb-[4.5rem] pt-12 min-[640px]:pb-32 min-[640px]:pt-[4.5rem] min-[1100px]:grid-cols-[1.02fr_0.98fr] min-[1100px]:gap-14 min-[1100px]:pb-[7.5rem]">
        <div className="min-w-0">
          <p
            className="enter inline-flex items-center gap-2 rounded-full bg-brand-light py-1.5 pl-2 pr-3.5 font-ui text-[0.8125rem] font-medium text-brand-deep"
            style={delay(0)}
          >
            <span
              aria-hidden="true"
              className="ml-1.5 size-2 rounded-full bg-brand shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-brand)_18%,transparent)]"
            />
            AI Automation · Phần mềm · SaaS
          </p>
          <h1
            id="hero-title"
            className="enter mt-6 text-balance text-[clamp(2.25rem,5.4vw,4rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink"
            style={delay(1)}
          >
            Tự động hóa vận hành. Phần mềm{" "}
            <span className="text-brand-deep">đúng với cách bạn làm việc.</span>
          </h1>
          <p
            className="enter mt-6 max-w-[60ch] text-pretty text-[1.03125rem] leading-[1.65] text-body sm:text-lg"
            style={delay(2)}
          >
            VEX Tech thiết kế và xây dựng giải pháp tự động hóa AI, phần mềm
            quản trị và tích hợp hệ thống cho doanh nghiệp vừa và nhỏ tại Việt
            Nam.
          </p>
          <div
            className="enter mt-9 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap"
            style={delay(3)}
          >
            <ButtonLink href={CONTACT_HREF}>
              Đặt lịch tư vấn
              <IconArrowRight className="size-[1.125rem]" />
            </ButtonLink>
            <ButtonLink
              href={DEMO_HREF}
              variant="secondary"
              className="[&_svg]:translate-x-0!"
            >
              <IconPlay className="size-3.5" />
              Xem demo giao diện
            </ButtonLink>
          </div>
          <p
            className="enter mt-[1.125rem] font-sans text-[0.9375rem] font-medium tracking-[0.02em] text-ink-3"
            style={delay(4)}
          >
            <b className="font-semibold text-brand-deep">Build Smarter.</b> Grow
            Faster.
          </p>
        </div>

        <div className="enter relative min-w-0" style={delay(2)}>
          <div
            role="img"
            aria-label="Giao diện minh họa quy trình tự động hóa: nhận yêu cầu, AI phân loại, người phụ trách duyệt"
            className="overflow-hidden rounded-3xl border border-line bg-white shadow-raised"
          >
            <div
              aria-hidden="true"
              className="flex items-center gap-2 border-b border-line bg-brand-tint px-4 py-3"
            >
              <i className="size-2.5 rounded-full bg-chrome" />
              <i className="size-2.5 rounded-full bg-chrome" />
              <i className="size-2.5 rounded-full bg-chrome" />
              <span className="ml-2.5 font-ui text-xs text-ink-3">
                Quy trình tự động
              </span>
              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-warn-line bg-warn-soft px-2.5 py-0.5 font-ui text-xs font-medium text-warn">
                Minh họa
              </span>
            </div>
            <ol aria-hidden="true" className="grid gap-4 p-5">
              {flowRows.map((row, index) => (
                <li key={row.title} className="relative">
                  {index > 0 ? (
                    <span className="absolute -top-3 left-[1.875rem] h-2.5 w-0.5 bg-[repeating-linear-gradient(var(--color-brand)_0_3px,transparent_3px_6px)]" />
                  ) : null}
                  <div className="flex items-center gap-3 rounded-[14px] border border-line bg-white px-3.5 py-3">
                    <span className={iconTileClass}>
                      <row.icon className="size-[1.125rem]" />
                    </span>
                    <span className="min-w-0">
                      <b className="block font-sans text-sm font-semibold leading-[1.3] text-ink">
                        {row.title}
                      </b>
                      <small className="text-[0.78125rem] text-ink-3">
                        {row.text}
                      </small>
                    </span>
                    <span
                      className={`ml-auto inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 font-ui text-xs font-medium ${statusClass[row.status]}`}
                    >
                      {row.status === "run" ? (
                        <span className="size-1.5 rounded-full bg-brand" />
                      ) : null}
                      {row.statusLabel}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div
            aria-hidden="true"
            className="mt-4 flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 shadow-raised min-[640px]:absolute min-[640px]:-bottom-14 min-[640px]:left-2 min-[640px]:mt-0 min-[1100px]:-bottom-16 min-[1100px]:-left-8"
          >
            <span className={iconTileClass}>
              <IconShield className="size-[1.125rem]" />
            </span>
            <span>
              <b className="block font-sans text-sm font-semibold text-ink">
                Nhật ký hoạt động
              </b>
              <small className="text-xs text-ink-3">
                Mọi bước đều được ghi lại
              </small>
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}

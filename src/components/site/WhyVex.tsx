import Image from "next/image";
import type { ComponentType } from "react";
import { Container, SectionHeading } from "@/components/ui/Layout";
import {
  IconCheck,
  IconLayers,
  IconShield,
  IconUsers,
} from "@/components/ui/icons";

const principles: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  text: string;
}[] = [
  {
    icon: IconUsers,
    title: "Bắt đầu từ quy trình của bạn",
    text: "Giải pháp được thiết kế quanh cách làm việc thực tế, không áp khuôn có sẵn.",
  },
  {
    icon: IconShield,
    title: "Bảo mật là nền móng",
    text: "Phân quyền theo vai trò, nhật ký hoạt động, và mã hóa thông tin xác thực ngay từ thiết kế.",
  },
  {
    icon: IconLayers,
    title: "Kiến trúc dễ mở rộng",
    text: "Chia module rõ ràng để thêm tính năng hoặc tích hợp mới mà không phải làm lại từ đầu.",
  },
  {
    icon: IconCheck,
    title: "Minh bạch từng bước",
    text: "Làm theo mốc nhỏ, có tiêu chí nghiệm thu rõ ràng và bạn duyệt trước các quyết định quan trọng.",
  },
];

// Chỉ liệt kê công nghệ đã kiểm chứng được (repo website + hạ tầng đang chạy).
// S2A còn có FastAPI, Redis, Celery: chờ Founder xác nhận trước khi thêm.
const stack = ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Docker"];

export function WhyVex() {
  return (
    <section
      id="vi-sao"
      aria-labelledby="why-title"
      className="bg-white pb-20 pt-6 min-[820px]:pb-28"
    >
      <Container className="grid items-center gap-12 min-[1100px]:grid-cols-[1.05fr_0.95fr] min-[1100px]:gap-16">
        <div className="min-w-0">
          <SectionHeading
            id="why-title"
            eyebrow="Vì sao VEX Tech"
            title="Nguyên tắc rõ ràng, nền tảng kỹ thuật hiện đại."
            description="Chúng tôi chọn công nghệ phổ biến, có cộng đồng lớn, để hệ thống của bạn dễ bảo trì và dễ phát triển về sau."
          />
          <ul className="mt-11 grid gap-x-7 gap-y-8 min-[640px]:grid-cols-2">
            {principles.map((item) => (
              <li key={item.title}>
                <span className="grid size-10 place-items-center rounded-xl bg-brand-light text-brand-deep">
                  <item.icon className="size-5" />
                </span>
                <h3 className="mb-1.5 mt-3.5 font-sans text-[1.0625rem] font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="text-pretty text-[0.9375rem] leading-relaxed text-body">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="on-dark min-w-0 overflow-hidden rounded-[1.75rem] bg-night text-white shadow-raised">
          <Image
            src="/images/vex-tech-logo.png"
            alt="Logo VEX Tech"
            width={1536}
            height={1024}
            sizes="(min-width: 1100px) 560px, 100vw"
            className="aspect-[3/2] h-auto w-full object-cover"
          />
          <div className="border-t border-white/[0.08] px-6 pb-[1.625rem] pt-[1.375rem]">
            <h3 className="mb-3.5 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-night-muted">
              Nền tảng kỹ thuật ưu tiên
            </h3>
            <ul className="flex flex-wrap gap-2" aria-label="Công nghệ">
              {stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-night-muted/30 px-3 py-1.5 font-ui text-[0.8125rem] text-night-ink"
                >
                  {tech}
                </li>
              ))}
            </ul>
            <p className="mt-3.5 font-ui text-[0.78125rem] text-night-muted">
              Công nghệ cụ thể được chọn theo từng dự án.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

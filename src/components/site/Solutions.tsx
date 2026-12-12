import type { ComponentType } from "react";
import { SERVICE_NAMES } from "@/lib/site";
import { Container, SectionHeading } from "@/components/ui/Layout";
import {
  IconCheck,
  IconCode,
  IconGrid,
  IconLink,
  IconSpark,
} from "@/components/ui/icons";

type Service = {
  icon: ComponentType<{ className?: string }>;
  text: string;
  points: readonly [string, string, string];
};

// Thứ tự trùng với SERVICE_NAMES (dùng chung với footer).
const services: readonly Service[] = [
  {
    icon: IconSpark,
    text: "Tự động hóa các tác vụ lặp lại trong vận hành: tiếp nhận yêu cầu, phân loại, cập nhật dữ liệu, gửi thông báo.",
    points: [
      "Quy trình tự động theo điều kiện",
      "AI hỗ trợ phân loại, tóm tắt",
      "Con người duyệt ở bước quan trọng",
    ],
  },
  {
    icon: IconCode,
    text: "Xây ứng dụng web riêng, khớp với cách doanh nghiệp bạn đang làm việc thay vì ép quy trình theo phần mềm có sẵn.",
    points: [
      "Web app và cổng nội bộ",
      "Thiết kế UX theo người dùng thực tế",
      "Phát triển theo từng mốc nhỏ",
    ],
  },
  {
    icon: IconGrid,
    text: "Hệ thống quản lý khách hàng, đơn hàng, công việc, báo cáo, và nền tảng SaaS nhiều tổ chức, nhiều vai trò.",
    points: [
      "Phân quyền theo vai trò",
      "Nhật ký hoạt động",
      "Dashboard và báo cáo",
    ],
  },
  {
    icon: IconLink,
    text: "Kết nối các công cụ đang dùng để dữ liệu chạy một chiều thông suốt, giảm nhập liệu thủ công giữa các nơi.",
    points: [
      "Kết nối qua API chính thức",
      "Đồng bộ dữ liệu giữa hệ thống",
      "Theo dõi lỗi và thử lại an toàn",
    ],
  },
];

export function Solutions() {
  return (
    <section
      id="giai-phap"
      aria-labelledby="solutions-title"
      className="bg-white py-20 min-[820px]:py-28"
    >
      <Container>
        <SectionHeading
          id="solutions-title"
          eyebrow="Giải pháp"
          title="Bốn mảng chuyên môn, một cách làm nhất quán."
          description="Từ tự động hóa nhỏ cho một bộ phận đến nền tảng SaaS nhiều tổ chức, mỗi dự án đi qua cùng một quy trình rõ ràng."
        />
        <ul className="mt-10 grid gap-5 min-[640px]:grid-cols-2 min-[820px]:mt-14 min-[1100px]:grid-cols-4">
          {services.map((service, index) => (
            <li key={SERVICE_NAMES[index]} className="min-w-0">
              <article className="group flex h-full flex-col gap-4 rounded-3xl border border-line bg-white px-6 pb-6 pt-7 transition-[translate,box-shadow,border-color] duration-300 ease-[var(--ease-out)] hover:border-brand/30 hover:shadow-raised motion-safe:hover:-translate-y-1.5 motion-reduce:transition-none">
                <span className="grid size-12 place-items-center rounded-[14px] bg-brand-light text-brand-deep transition-colors duration-300 group-hover:bg-brand-deep group-hover:text-white motion-reduce:transition-none">
                  <service.icon className="size-[1.375rem]" />
                </span>
                <h3 className="font-sans text-xl font-semibold leading-tight tracking-[-0.02em] text-ink">
                  {SERVICE_NAMES[index]}
                </h3>
                <p className="text-pretty text-[0.9375rem] leading-relaxed text-body">
                  {service.text}
                </p>
                <ul className="mt-auto grid gap-2 border-t border-line pt-4">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-body"
                    >
                      <IconCheck className="mt-1 size-3.5 shrink-0 text-brand" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

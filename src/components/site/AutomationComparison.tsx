"use client";

import { useState, type CSSProperties, type ComponentType } from "react";
import { Container, SectionHeading } from "@/components/ui/Layout";
import {
  IconBolt,
  IconCheck,
  IconDatabase,
  IconShield,
} from "@/components/ui/icons";

type WorkflowMode = "manual" | "automation";

type Step = readonly [title: string, detail: string];

const workflows: Record<WorkflowMode, { label: string; heading: string; steps: readonly Step[] }> = {
  manual: {
    label: "Cách làm thủ công",
    heading: "Ví dụ: xử lý yêu cầu khách hàng, thủ công",
    steps: [
      ["Yêu cầu đến qua nhiều kênh", "Tin nhắn, email, cuộc gọi"],
      ["Nhân viên chép tay vào bảng tính", "Dễ sót, dễ sai"],
      ["Hỏi lại để biết ai xử lý", "Không rõ trạng thái"],
      ["Cuối tháng tổng hợp báo cáo", "Mất thời gian đối chiếu"],
    ],
  },
  automation: {
    label: "Với quy trình VEX",
    heading: "Ví dụ: xử lý yêu cầu khách hàng, tự động",
    steps: [
      ["Yêu cầu vào một điểm tiếp nhận", "Biểu mẫu, email, tích hợp API"],
      ["AI phân loại, điền dữ liệu có cấu trúc", "Người xác nhận khi cần"],
      ["Giao việc và nhắc hạn tự động", "Trạng thái luôn hiển thị"],
      ["Dashboard cập nhật theo thời gian thực", "Một nguồn dữ liệu chung"],
    ],
  },
};

const modes: readonly WorkflowMode[] = ["manual", "automation"];

const points: { icon: ComponentType<{ className?: string }>; title: string; text: string }[] = [
  {
    icon: IconBolt,
    title: "Tự động hóa việc lặp lại",
    text: "Chuyển các thao tác theo quy tắc sang hệ thống, con người chỉ xử lý ngoại lệ và quyết định.",
  },
  {
    icon: IconDatabase,
    title: "Một nguồn dữ liệu chung",
    text: "Dữ liệu khách hàng, đơn hàng, công việc nằm cùng một nơi, thay vì rải rác ở nhiều tệp.",
  },
  {
    icon: IconShield,
    title: "Có kiểm soát và truy vết",
    text: "Phân quyền theo vai trò, bước duyệt rõ ràng và nhật ký cho mọi thao tác quan trọng.",
  },
];

export function AutomationComparison() {
  const [mode, setMode] = useState<WorkflowMode>("automation");
  const workflow = workflows[mode];
  const isAuto = mode === "automation";

  return (
    <section
      id="gia-tri"
      aria-labelledby="value-title"
      className="bg-brand-light py-20 min-[820px]:py-28"
    >
      <Container className="grid items-start gap-12 min-[1100px]:grid-cols-[1fr_1.1fr] min-[1100px]:gap-[4.5rem]">
        <div className="min-w-0">
          <SectionHeading
            id="value-title"
            eyebrow="AI Automation & phần mềm quản trị"
            title="Để đội ngũ tập trung vào việc cần đến con người."
            description="Nhiều doanh nghiệp mất phần lớn thời gian vào việc lặp lại giữa các công cụ rời rạc. Chúng tôi nối các công cụ đó thành một quy trình rõ ràng, có kiểm soát."
          />
          <ul className="mt-10 grid gap-7">
            {points.map((point) => (
              <li key={point.title} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-4">
                <span className="grid size-11 place-items-center rounded-xl bg-white text-brand-deep shadow-soft">
                  <point.icon className="size-5" />
                </span>
                <div>
                  <h3 className="mb-1 font-sans text-lg font-semibold text-ink">{point.title}</h3>
                  <p className="text-[0.96875rem] leading-relaxed text-body">{point.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 rounded-3xl bg-white p-2 shadow-raised">
          <fieldset className="grid grid-cols-2 rounded-2xl bg-brand-light p-1">
            <legend className="sr-only">So sánh cách vận hành</legend>
            {modes.map((value) => (
              <label key={value} className="min-w-0 cursor-pointer">
                <input
                  type="radio"
                  name="workflow-mode"
                  value={value}
                  checked={mode === value}
                  onChange={() => setMode(value)}
                  className="peer sr-only"
                />
                <span className="flex min-h-11 items-center justify-center rounded-xl px-2 text-center font-ui text-sm font-medium leading-5 text-body transition-[background-color,color,box-shadow] duration-200 hover:text-brand-deep peer-checked:bg-white peer-checked:text-brand-deep peer-checked:shadow-soft peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-deep motion-reduce:transition-none min-[400px]:text-[0.90625rem]">
                  {workflows[value].label}
                </span>
              </label>
            ))}
          </fieldset>

          <div className="px-5 pb-5 pt-6">
            <h3 className="mb-[1.125rem] font-sans text-[0.9375rem] font-semibold text-ink-3">
              {workflow.heading}
            </h3>
            <ol key={mode} aria-live="polite" aria-label={workflow.heading} className="grid">
              {workflow.steps.map(([title, detail], index) => (
                <li
                  key={title}
                  className="enter relative grid grid-cols-[1.75rem_minmax(0,1fr)] gap-3.5 pb-[1.125rem] last:pb-0"
                  style={{ "--i": index } as CSSProperties}
                >
                  {index < workflow.steps.length - 1 ? (
                    <span aria-hidden="true" className="absolute bottom-0 left-[0.8125rem] top-7 w-0.5 bg-line" />
                  ) : null}
                  <span
                    aria-hidden="true"
                    className={`grid size-7 place-items-center rounded-full ${
                      isAuto ? "bg-brand-light text-brand-deep" : "bg-mute-soft text-ink-3"
                    }`}
                  >
                    {isAuto ? (
                      <IconCheck className="size-[0.9375rem]" />
                    ) : (
                      <span className="font-ui text-xs font-semibold">{index + 1}</span>
                    )}
                  </span>
                  <div className="min-w-0 pt-[3px]">
                    <b className="block text-[0.96875rem] font-medium leading-snug text-ink">{title}</b>
                    <small className="text-[0.84375rem] text-ink-3">{detail}</small>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <p className="mx-5 mb-4 mt-1 border-t border-dashed border-line pt-3.5 font-ui text-[0.8125rem] text-ink-3">
            Minh họa mô tả cách tiếp cận, không phải số liệu đo lường.
          </p>
        </div>
      </Container>
    </section>
  );
}

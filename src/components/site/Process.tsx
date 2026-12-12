"use client";

import { useRef, useState, type ComponentType, type KeyboardEvent } from "react";
import { Container, SectionHeading } from "@/components/ui/Layout";
import {
  IconCheck,
  IconCode,
  IconFile,
  IconLayers,
  IconRocket,
} from "@/components/ui/icons";

type Step = {
  title: string;
  summary: string;
  text: string;
  outputs: readonly [string, string, string];
  icon: ComponentType<{ className?: string }>;
};

const steps: readonly Step[] = [
  {
    title: "Khảo sát & phân tích",
    summary: "Hiểu quy trình hiện tại",
    text: "Chúng tôi tìm hiểu cách bạn đang vận hành, các điểm nghẽn, dữ liệu và hệ thống đang dùng, để xác định việc nào đáng tự động hóa trước.",
    outputs: [
      "Bản mô tả yêu cầu và phạm vi",
      "Danh sách ưu tiên theo giá trị và độ khó",
      "Các giả định và rủi ro được ghi rõ",
    ],
    icon: IconFile,
  },
  {
    title: "Thiết kế giải pháp",
    summary: "Duyệt trước khi lập trình",
    text: "Kiến trúc, luồng người dùng và giao diện mẫu được trình bày để bạn xem và chỉnh sửa trước khi bắt đầu xây dựng.",
    outputs: [
      "Prototype giao diện tương tác",
      "Kiến trúc hệ thống và mô hình dữ liệu",
      "Kế hoạch triển khai theo giai đoạn",
    ],
    icon: IconLayers,
  },
  {
    title: "Phát triển & kiểm thử",
    summary: "Từng mốc nhỏ, dùng thử sớm",
    text: "Phần mềm được làm theo các mốc nhỏ. Bạn dùng thử sớm, góp ý sớm, và mỗi mốc đều được kiểm thử trước khi sang bước tiếp theo.",
    outputs: [
      "Bản chạy thử sau mỗi mốc",
      "Kiểm thử chức năng và phân quyền",
      "Báo cáo tiến độ rõ ràng",
    ],
    icon: IconCode,
  },
  {
    title: "Triển khai & đồng hành",
    summary: "Vận hành và cải tiến",
    text: "Đưa hệ thống vào sử dụng, hướng dẫn đội ngũ, theo dõi vận hành và tiếp tục cải tiến theo nhu cầu thực tế.",
    outputs: [
      "Hướng dẫn sử dụng cho đội ngũ",
      "Giám sát và xử lý sự cố",
      "Cải tiến theo phản hồi",
    ],
    icon: IconRocket,
  },
];

const tabId = (i: number) => `process-tab-${i}`;
const PANEL_ID = "process-panel";

export function Process() {
  const [current, setCurrent] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = steps[current];

  // WAI-ARIA tabs, kích hoạt tự động; danh sách dọc nhưng nhận cả 4 phím mũi tên.
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = steps.length - 1;
    const next: Record<string, number> = {
      ArrowDown: current === last ? 0 : current + 1,
      ArrowRight: current === last ? 0 : current + 1,
      ArrowUp: current === 0 ? last : current - 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in next)) return;
    event.preventDefault();
    setCurrent(next[event.key]);
    tabRefs.current[next[event.key]]?.focus();
  };

  return (
    <section
      id="quy-trinh"
      aria-labelledby="process-title"
      className="border-y border-line bg-brand-tint py-20 min-[820px]:py-28"
    >
      <Container>
        <SectionHeading
          id="process-title"
          eyebrow="Cách chúng tôi làm việc"
          title="Bốn bước, mỗi bước có đầu ra rõ ràng."
          description="Bạn luôn biết dự án đang ở đâu và bước tiếp theo là gì. Chọn từng bước để xem chi tiết."
        />

        <div className="mt-10 grid gap-6 min-[820px]:mt-14 min-[1100px]:grid-cols-[0.9fr_1.1fr] min-[1100px]:items-stretch min-[1100px]:gap-10">
          <div
            role="tablist"
            aria-label="Các bước làm việc"
            aria-orientation="vertical"
            className="grid content-start gap-2"
          >
            {steps.map((item, index) => {
              const selected = index === current;
              return (
                <button
                  key={item.title}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={tabId(index)}
                  aria-selected={selected}
                  aria-controls={PANEL_ID}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setCurrent(index)}
                  onKeyDown={onKeyDown}
                  className="group grid min-h-11 grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-transparent px-4 py-3.5 text-left transition-[background-color,border-color,box-shadow] duration-200 hover:bg-white aria-selected:border-line aria-selected:bg-white aria-selected:shadow-soft motion-reduce:transition-none"
                >
                  <span className="grid size-10 place-items-center rounded-full border border-line-strong bg-white font-sans text-[0.9375rem] font-semibold text-brand-deep transition-colors duration-200 group-aria-selected:border-brand-deep group-aria-selected:bg-brand-deep group-aria-selected:text-white motion-reduce:transition-none">
                    {index + 1}
                  </span>
                  <span className="min-w-0">
                    <b className="block font-sans text-[1.0625rem] font-semibold text-ink min-[640px]:text-lg">
                      {item.title}
                    </b>
                    <small className="text-sm text-ink-3">{item.summary}</small>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id={PANEL_ID}
            role="tabpanel"
            aria-labelledby={tabId(current)}
            tabIndex={0}
            className="flex min-w-0 flex-col gap-5 rounded-3xl border border-line bg-white p-6 shadow-soft min-[640px]:p-9"
          >
            <div key={current} className="panel-enter flex flex-col gap-5">
              <span className="grid size-12 place-items-center rounded-[14px] bg-brand-light text-brand-deep">
                <step.icon className="size-6" />
              </span>
              <h3 className="font-sans text-[1.5rem] font-semibold leading-tight tracking-[-0.02em] text-ink min-[640px]:text-[1.625rem]">
                {step.title}
              </h3>
              <p className="text-pretty text-base leading-relaxed text-body min-[640px]:text-[1.03125rem]">
                {step.text}
              </p>
              <div className="grid gap-2.5">
                <h4 className="font-sans text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-ink-3">
                  Đầu ra
                </h4>
                <ul className="grid gap-2.5">
                  {step.outputs.map((output) => (
                    <li
                      key={output}
                      className="flex items-start gap-2.5 text-[0.96875rem] leading-relaxed text-ink"
                    >
                      <IconCheck className="mt-1 size-[0.9375rem] shrink-0 text-brand" />
                      <span>{output}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="sr-only">
              Bước {current + 1} trên {steps.length}
            </p>
            <div aria-hidden="true" className="mt-auto h-1 overflow-hidden rounded bg-brand-light">
              <i
                className="block h-full rounded bg-brand transition-[width] duration-500 ease-[var(--ease-out)] motion-reduce:transition-none"
                style={{ width: `${((current + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

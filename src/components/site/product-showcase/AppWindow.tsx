import type { ReactNode } from "react";
import { DemoPill } from "./showcase-ui";

export function AppWindow({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-brand-deep/10 bg-white shadow-raised">
      <div className="flex items-center gap-2 border-b border-brand-deep/10 bg-brand-tint px-3 py-2.5 min-[560px]:px-4">
        <span aria-hidden="true" className="flex shrink-0 gap-2">
          <i className="size-2.5 rounded-full bg-chrome" />
          <i className="size-2.5 rounded-full bg-chrome" />
          <i className="size-2.5 rounded-full bg-chrome" />
        </span>
        <span className="ml-2 hidden min-w-0 truncate font-ui text-[12.5px] text-ink-3 min-[560px]:block">
          {title}
        </span>
        <DemoPill />
      </div>
      {children}
    </div>
  );
}

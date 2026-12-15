import { Terminal } from "lucide-react";
import { personal } from "../../data/personal";
import { GlassPanel } from "../ui/GlassPanel";
import { DeveloperTerminal } from "./DeveloperTerminal";

export function ProfileSummaryBar() {
  return (
    <GlassPanel className="col-span-2 min-w-0 self-start lg:col-span-1">
      <div className="flex min-h-14 items-center justify-between gap-2 border-b border-white/10 px-4 sm:px-5">
        <span className="flex items-center gap-2 font-mono text-xs text-text-muted" aria-hidden="true">
          <Terminal size={15} />
          <span className="hidden lg:inline">visitor@daffa:~ $</span> fastfetch
        </span>
        <DeveloperTerminal />
      </div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 p-4 text-sm leading-6 sm:gap-x-8 sm:p-5">
        {personal.homeSummary.map((item) => (
          <div key={item.label} className="contents">
            <dt className="font-mono text-xs leading-6 text-text-muted">{item.label}</dt>
            <dd className="text-pretty">{item.value}</dd>
          </div>
        ))}
      </dl>
    </GlassPanel>
  );
}

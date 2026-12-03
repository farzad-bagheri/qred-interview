import { ChevronRight, Wallet } from "lucide-react";
import type { Dashboard } from "../api";
import { money } from "../utils/format";
import type { PanelProps } from "../utils/types";
import { InfoPanel } from "./InfoPanel";

export function SpendSection({
  dashboard,
  activePanel,
  onToggle,
  onClose,
}: PanelProps & { dashboard: Dashboard }) {
  const remainingPercent = Math.min(
    100,
    (dashboard.remainingSpend / dashboard.spendingLimit) * 100,
  );

  return (
    <section
      aria-labelledby="spend-heading"
      className="surface flex flex-col p-5 sm:p-6"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="eyebrow">STAY ON TOP OF SPENDING</p>
          <h2 id="spend-heading" className="section-title">
            Remaining spend
          </h2>
        </div>
        <span className="rounded-full bg-[#f1f5ee] p-2.5 dark:bg-[#2c3c30]">
          <Wallet size={19} />
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-center py-9 lg:py-5">
        <p className="text-sm text-[#728177] dark:text-[#a7b9ac]">
          Available to spend
        </p>
        <p className="mt-2 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
          {money(dashboard.remainingSpend)}
        </p>
        <p className="mt-2 text-sm text-[#728177] dark:text-[#a7b9ac]">
          of {money(dashboard.spendingLimit)} limit
        </p>
        <div
          className="mt-7 h-2.5 overflow-hidden rounded-full bg-[#e8eee8] dark:bg-[#334439]"
          role="progressbar"
          aria-label="Remaining spending limit"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(remainingPercent)}
        >
          <div
            className="h-full rounded-full bg-[#91d34e]"
            style={{ width: `${remainingPercent}%` }}
          />
        </div>
      </div>
      <button
        type="button"
        className="flex items-center justify-between border-t border-[#edf1ed] pt-4 text-left text-sm font-semibold dark:border-[#334439]"
        onClick={() => onToggle("spend")}
        aria-expanded={activePanel === "spend"}
      >
        <span>Based on your set limit</span>
        <ChevronRight size={18} />
      </button>
      {activePanel === "spend" && (
        <InfoPanel title="Spending limit" onClose={onClose}>
          You have {money(dashboard.remainingSpend)} remaining of your{" "}
          {money(dashboard.spendingLimit)} demo limit.
        </InfoPanel>
      )}
    </section>
  );
}

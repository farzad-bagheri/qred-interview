import { ChevronRight, ReceiptText } from "lucide-react";
import type { Dashboard } from "../api";
import { date, money } from "../utils/format";
import type { PanelProps } from "../utils/types";
import { InfoPanel } from "./InfoPanel";

export function InvoiceBanner({
  dashboard,
  activePanel,
  onToggle,
  onClose,
}: PanelProps & { dashboard: Dashboard }) {
  return (
    <>
      <button
        type="button"
        onClick={() => onToggle("invoice")}
        aria-expanded={activePanel === "invoice"}
        className="mb-5 flex w-full items-center gap-3 rounded-2xl bg-[#e8f5d6] p-4 text-left text-[#263d21] transition hover:bg-[#dff0c7] sm:px-5 dark:bg-[#30452d] dark:text-[#e8f7df] dark:hover:bg-[#3b5436]"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/70 dark:bg-white/10">
          <ReceiptText size={19} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-bold">
            Invoice due {date(dashboard.invoiceDue)}
          </span>
          <span className="mt-0.5 block text-xs text-[#5b7456] dark:text-[#bad0b5]">
            {money(dashboard.invoiceAmount)} ready to review
          </span>
        </span>
        <ChevronRight size={19} />
      </button>
      {activePanel === "invoice" && (
        <InfoPanel title="Invoice details" onClose={onClose}>
          Your demo invoice for {money(dashboard.invoiceAmount)} is due on{" "}
          {date(dashboard.invoiceDue)}. No payment is required.
        </InfoPanel>
      )}
    </>
  );
}

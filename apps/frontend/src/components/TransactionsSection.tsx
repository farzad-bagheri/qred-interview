import { ArrowDownLeft, ChevronRight, CreditCard } from "lucide-react";
import type { Transaction } from "../api";
import { date, money } from "../utils/format";

const PREVIEW_COUNT = 3;

export function TransactionsSection({
  transactions,
  showAll,
  onToggleShowAll,
}: {
  transactions: Transaction[];
  showAll: boolean;
  onToggleShowAll: () => void;
}) {
  const visible = showAll ? transactions : transactions.slice(0, PREVIEW_COUNT);
  const remaining = Math.max(0, transactions.length - PREVIEW_COUNT);

  return (
    <section
      id="transactions"
      aria-labelledby="transactions-heading"
      className="surface mt-5 overflow-hidden"
    >
      <div className="flex items-center justify-between px-5 py-6 sm:px-6">
        <div>
          <p className="eyebrow">YOUR ACTIVITY</p>
          <h2 id="transactions-heading" className="section-title">
            Latest transactions
          </h2>
        </div>
        <span className="rounded-full bg-[#f1f5ee] p-2.5 dark:bg-[#2c3c30]">
          <ArrowDownLeft size={19} />
        </span>
      </div>
      {visible.length ? (
        <ul>
          {visible.map((transaction) => (
            <li
              key={transaction.id}
              className="flex items-center gap-3 border-t border-[#edf1ed] px-5 py-4 sm:px-6 dark:border-[#334439]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f2f5f1] text-[#485f4d] dark:bg-[#304136] dark:text-[#c2d8c6]">
                <CreditCard size={19} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">
                  {transaction.merchant}
                </span>
                <span className="mt-1 block text-xs text-[#839087] dark:text-[#a7b9ac]">
                  {transaction.category} · {date(transaction.date)}
                </span>
              </span>
              <span className="whitespace-nowrap text-sm font-semibold">
                −{money(transaction.amount)}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="border-t border-[#edf1ed] px-5 py-6 text-sm text-[#728177] dark:border-[#334439]">
          No transactions yet.
        </p>
      )}
      {remaining > 0 && (
        <button
          type="button"
          onClick={onToggleShowAll}
          aria-expanded={showAll}
          className="flex w-full items-center justify-between border-t border-[#edf1ed] px-5 py-5 text-left text-sm font-semibold text-[#476c39] hover:bg-[#f8faf6] sm:px-6 dark:border-[#334439] dark:text-[#b9e798] dark:hover:bg-[#26372b]"
        >
          <span>
            {showAll
              ? "Show latest transactions"
              : `View ${remaining} more transactions`}
          </span>
          <ChevronRight size={18} className={showAll ? "-rotate-90" : ""} />
        </button>
      )}
    </section>
  );
}

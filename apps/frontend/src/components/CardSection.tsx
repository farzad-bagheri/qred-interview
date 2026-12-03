import { ArrowRight } from "lucide-react";
import type { Dashboard } from "../api";
import type { PanelProps } from "../utils/types";
import { InfoPanel } from "./InfoPanel";

export function CardSection({
  dashboard,
  activePanel,
  onToggle,
  onClose,
}: PanelProps & { dashboard: Dashboard }) {
  return (
    <section aria-labelledby="card-heading" className="surface p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="eyebrow">MADE FOR BUSINESS</p>
          <h2 id="card-heading" className="section-title">
            Your Qred card
          </h2>
        </div>
        <button
          type="button"
          className="text-link"
          onClick={() => onToggle("card")}
          aria-expanded={activePanel === "card"}
        >
          Card details <ArrowRight size={16} />
        </button>
      </div>
      <button
        type="button"
        onClick={() => onToggle("card")}
        aria-label="View card details"
        className="card-art relative block aspect-[1.8] w-full overflow-hidden rounded-2xl p-6 text-left text-white sm:p-8"
      >
        <span className="relative z-10 flex h-full flex-col justify-between">
          <span className="text-2xl font-black tracking-[-0.09em]">
            qred<span className="text-[#b8e965]">.</span>
          </span>
          <span>
            <span className="block text-xs font-medium tracking-[0.2em] text-[#c2d5c7]">
              BUSINESS CARD
            </span>
            <span className="mt-2 block text-lg font-medium tracking-[0.14em]">
              •••• &nbsp;•••• &nbsp;•••• &nbsp;
              {dashboard.cardLastFour}
            </span>
          </span>
          <span className="flex justify-between text-xs font-semibold uppercase tracking-wider">
            <span>{dashboard.name}</span>
            <span>VISA</span>
          </span>
        </span>
      </button>
      <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#728177] dark:text-[#b3c5b7]">
        <span
          className={`h-2 w-2 rounded-full ${dashboard.cardActive ? "bg-[#64a930]" : "bg-[#d6a64c]"}`}
        />
        {dashboard.cardActive ? "Active" : "Ready to activate"}{" "}
        <span className="ml-auto">Demo card</span>
      </div>
      {activePanel === "card" && (
        <InfoPanel title="Card details" onClose={onClose}>
          Your demo card ending in {dashboard.cardLastFour} is{" "}
          {dashboard.cardActive ? "active" : "not activated yet"}. This card
          cannot be used for real purchases.
        </InfoPanel>
      )}
    </section>
  );
}

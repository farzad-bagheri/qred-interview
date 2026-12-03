import { Check, CircleHelp, ShieldCheck, Sparkles } from "lucide-react";
import type { PanelProps } from "../utils/types";
import { InfoPanel } from "./InfoPanel";

export function Actions({
  cardActive,
  activating,
  onActivate,
  activePanel,
  onToggle,
  onClose,
}: PanelProps & {
  cardActive: boolean;
  activating: boolean;
  onActivate: () => void;
}) {
  return (
    <>
      <div id="support" className="mt-5 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          disabled={cardActive || activating}
          onClick={onActivate}
          className="primary-button disabled:cursor-not-allowed disabled:opacity-65"
        >
          {cardActive ? (
            <>
              <Check size={18} /> Card activated
            </>
          ) : (
            <>
              <Sparkles size={18} />{" "}
              {activating ? "Activating..." : "Activate demo card"}
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => onToggle("support")}
          aria-expanded={activePanel === "support"}
          className="secondary-button"
        >
          <CircleHelp size={18} /> Contact support
        </button>
      </div>
      {activePanel === "support" && (
        <InfoPanel title="Demo support" onClose={onClose}>
          This is a demo dashboard. Support is not connected, and no message
          will be sent.
        </InfoPanel>
      )}
      <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-[#8a988e]">
        <ShieldCheck size={15} /> Demo data only. No real financial operations.
      </p>
    </>
  );
}

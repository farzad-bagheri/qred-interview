import type { ReactNode } from "react";
import { X } from "lucide-react";

export function InfoPanel({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="mt-3 mb-4 rounded-xl border border-[#dbe7d7] bg-[#f7fbf4] p-4 text-sm dark:border-[#405344] dark:bg-[#243629]">
      <div className="mb-1 flex items-center justify-between gap-4">
        <h3 className="font-bold">{title}</h3>
        <button type="button" onClick={onClose} aria-label={`Close ${title}`}>
          <X size={17} />
        </button>
      </div>
      <p className="leading-relaxed text-[#637465] dark:text-[#bbccbd]">
        {children}
      </p>
    </div>
  );
}

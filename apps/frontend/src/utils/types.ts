export type Panel = "invoice" | "card" | "spend" | "support";

export interface PanelProps {
  activePanel: Panel | null;
  onToggle: (panel: Panel) => void;
  onClose: () => void;
}

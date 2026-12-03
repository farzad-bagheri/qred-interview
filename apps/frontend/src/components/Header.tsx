import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import type { Theme } from "../hooks/useTheme";

export function Header({
  theme,
  onToggleTheme,
  onSupport,
}: {
  theme: Theme;
  onToggleTheme: () => void;
  onSupport: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-[#e6ebe7] bg-white dark:border-[#2c3c33] dark:bg-[#17231c]">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="/"
          className="text-[30px] font-black tracking-[-0.09em]"
          aria-label="Qred home"
        >
          Qred<span className="text-[#b8e965]">.</span>
        </a>
        <div className="flex items-center gap-2 sm:gap-4">
          <span className="hidden text-sm font-medium text-[#68796e] sm:inline dark:text-[#a7b9ac]">
            Your business, moving forward.
          </span>
          <button
            type="button"
            className="icon-button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
          </button>
          <button
            type="button"
            className="icon-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav
          aria-label="Main menu"
          className="mx-auto flex max-w-6xl flex-wrap gap-5 border-t border-[#e6ebe7] px-5 py-4 text-sm font-semibold sm:px-8 dark:border-[#2c3c33]"
        >
          <a href="#overview" onClick={() => setMenuOpen(false)}>
            Overview
          </a>
          <a href="#transactions" onClick={() => setMenuOpen(false)}>
            Transactions
          </a>
          <button
            type="button"
            onClick={() => {
              onSupport();
              setMenuOpen(false);
              document.getElementById("support")?.scrollIntoView();
            }}
          >
            Support
          </button>
        </nav>
      )}
    </header>
  );
}

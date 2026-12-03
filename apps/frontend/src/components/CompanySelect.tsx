import { ChevronDown } from "lucide-react";
import type { Company } from "../api";

export function CompanySelect({
  companies,
  value,
  onChange,
}: {
  companies: Company[];
  value: number | null;
  onChange: (id: number) => void;
}) {
  return (
    <div className="relative w-full sm:w-64">
      <label htmlFor="company" className="sr-only">
        Select company
      </label>
      <select
        id="company"
        className="w-full appearance-none rounded-xl border border-[#dfe8df] bg-white px-4 py-3.5 pr-10 text-sm font-semibold shadow-sm outline-none focus:ring-2 focus:ring-[#9bd85a] dark:border-[#34483a] dark:bg-[#1d2b22]"
        value={value ?? ""}
        onChange={(event) => onChange(Number(event.target.value))}
        disabled={!companies.length}
      >
        {!companies.length && <option value="">Loading companies</option>}
        {companies.map((company) => (
          <option key={company.id} value={company.id}>
            {company.name}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-4 top-4"
        size={18}
      />
    </div>
  );
}

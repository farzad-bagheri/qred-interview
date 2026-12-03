import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { api } from "./api/api";
import type { Dashboard } from "./api/api.types";
import { Actions } from "./components/Actions";
import { CardSection } from "./components/CardSection";
import { CompanySelect } from "./components/CompanySelect";
import { Header } from "./components/Header";
import { InvoiceBanner } from "./components/InvoiceBanner";
import { SpendSection } from "./components/SpendSection";
import { TransactionsSection } from "./components/TransactionsSection";
import { useTheme } from "./hooks/useTheme";
import type { Panel } from "./utils/types";

export function App() {
  const { theme, toggleTheme } = useTheme();
  const queryClient = useQueryClient();
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(null);

  const companiesQuery = useQuery({
    queryKey: ["companies"],
    queryFn: ({ signal }) => api.companies({ signal }),
  });
  const companies = companiesQuery.data ?? [];
  const companyId = selectedId ?? companies[0]?.id ?? null;

  const dashboardQuery = useQuery({
    queryKey: ["dashboard", companyId],
    queryFn: ({ signal }) => api.dashboard(companyId as number, { signal }),
    enabled: companyId !== null,
  });
  const dashboard = dashboardQuery.data;

  const activation = useMutation({
    mutationFn: api.activate,
    onSuccess: (_result, id) => {
      queryClient.setQueryData<Dashboard>(
        ["dashboard", id],
        (current) => current && { ...current, cardActive: true },
      );
    },
    onError: (error) => console.error("Could not activate card:", error),
  });

  const error =
    companiesQuery.isError || dashboardQuery.isError
      ? "Could not load your dashboard. Please check that the API and database are running."
      : companiesQuery.isSuccess && !companies.length
        ? "No demo companies found."
        : activation.isError
          ? "Could not activate the demo card. Please try again."
          : "";

  function selectCompany(id: number) {
    setSelectedId(id);
    setShowAll(false);
    setPanel(null);
    activation.reset();
  }

  const panelProps = {
    activePanel: panel,
    onToggle: (next: Panel) => setPanel(panel === next ? null : next),
    onClose: () => setPanel(null),
  };

  return (
    <div className="min-h-screen bg-[#f7f8f6] text-[#172620] transition-colors dark:bg-[#101814] dark:text-[#edf5ef]">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onSupport={() => setPanel("support")}
      />

      <main
        id="overview"
        className="mx-auto max-w-6xl px-5 pb-16 pt-8 sm:px-8 sm:pt-12"
      >
        <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#718078] dark:text-[#9fb1a5]">
              Your business overview
            </p>
            <h1 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              Good to see you <span aria-hidden="true">✳</span>
            </h1>
            <p className="mt-2 text-sm text-[#718078] dark:text-[#a7b9ac]">
              Everything you need, all in one place.
            </p>
          </div>
          <CompanySelect
            companies={companies}
            value={companyId}
            onChange={selectCompany}
          />
        </div>

        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200"
          >
            {error}
          </div>
        )}
        {!dashboard && !error && (
          <p role="status" className="py-12 text-center text-sm text-[#718078]">
            Loading your overview...
          </p>
        )}
        {dashboard && (
          <>
            <InvoiceBanner dashboard={dashboard} {...panelProps} />
            <div className="grid gap-5 lg:grid-cols-2">
              <CardSection dashboard={dashboard} {...panelProps} />
              <SpendSection dashboard={dashboard} {...panelProps} />
            </div>
            <TransactionsSection
              transactions={dashboard.transactions}
              showAll={showAll}
              onToggleShowAll={() => setShowAll(!showAll)}
            />
            <Actions
              cardActive={dashboard.cardActive}
              activating={activation.isPending}
              onActivate={() => activation.mutate(dashboard.id)}
              {...panelProps}
            />
          </>
        )}
      </main>
    </div>
  );
}

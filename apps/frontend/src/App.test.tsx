import { QueryClientProvider } from "@tanstack/react-query";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import type { AxiosAdapter, InternalAxiosRequestConfig } from "axios";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { http } from "./api/api";
import { App } from "./App";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { createQueryClient } from "./queryClient";

const dashboard = {
  id: 1,
  name: "Company AB",
  cardLastFour: "4829",
  cardActive: false,
  spendingLimit: 1000000,
  remainingSpend: 540000,
  invoiceAmount: 460000,
  invoiceDue: "2026-12-28",
  transactions: ["Adobe", "Urban Deli", "SL", "Notion"].map(
    (merchant, index) => ({
      id: index + 1,
      merchant,
      category: "Business",
      amount: 10000,
      date: "2026-12-01",
    }),
  ),
};

const respond = (data: (url: string) => unknown) =>
  vi.fn(async (config: InternalAxiosRequestConfig) => ({
    data: data(config.url ?? ""),
    status: 200,
    statusText: "OK",
    headers: {},
    config,
  })) as unknown as AxiosAdapter;
const renderApp = () =>
  render(
    <QueryClientProvider client={createQueryClient(false)}>
      <App />
    </QueryClientProvider>,
  );

beforeEach(() => {
  localStorage.clear();
  http.defaults.adapter = respond((url) =>
    url === "/api/companies"
      ? [{ id: 1, name: "Company AB" }]
      : url.endsWith("/activate")
        ? { active: true }
        : dashboard,
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  document.documentElement.classList.remove("dark");
});

describe("dashboard", () => {
  it("loads data and expands transactions", async () => {
    renderApp();
    expect(await screen.findByText("Adobe")).toBeTruthy();
    expect(screen.queryByText("Notion")).toBeNull();
    fireEvent.click(
      screen.getByRole("button", { name: "View 1 more transactions" }),
    );
    expect(screen.getByText("Notion")).toBeTruthy();
    fireEvent.click(
      screen.getByRole("button", { name: "Show latest transactions" }),
    );
    expect(screen.queryByText("Notion")).toBeNull();
  });

  it("persists theme preference and activates the demo card", async () => {
    renderApp();
    fireEvent.click(
      screen.getByRole("button", { name: "Switch to dark mode" }),
    );
    expect(localStorage.getItem("theme")).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    fireEvent.click(
      await screen.findByRole("button", { name: "Activate demo card" }),
    );
    await screen.findByRole("button", { name: "Card activated" });
    expect(http.defaults.adapter).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "/api/companies/1/card/activate",
        method: "post",
      }),
    );
  });

  it("shows an error when the API fails", async () => {
    http.defaults.adapter = vi
      .fn()
      .mockRejectedValue(new Error("offline")) as unknown as AxiosAdapter;
    vi.spyOn(console, "error").mockImplementation(() => {});
    renderApp();
    expect((await screen.findByRole("alert")).textContent).toContain(
      "Could not load your dashboard",
    );
  });

  it("rejects an invalid dashboard response", async () => {
    http.defaults.adapter = respond((url) =>
      url === "/api/companies" ? [{ id: 1, name: "Company AB" }] : { id: 1 },
    );
    vi.spyOn(console, "error").mockImplementation(() => {});
    renderApp();
    await waitFor(() =>
      expect(screen.getByRole("alert").textContent).toContain(
        "Could not load your dashboard",
      ),
    );
  });

  it("renders a fallback when a component throws", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const Boom = () => {
      throw new Error("boom");
    };
    render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>,
    );
    expect(screen.getByRole("alert").textContent).toContain(
      "Something went wrong",
    );
  });
});

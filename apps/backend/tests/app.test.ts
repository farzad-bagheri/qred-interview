import request from "supertest";
import { describe, expect, it, vi } from "vitest";
import { createApp } from "../src/app.js";
import type { Repository } from "../src/repository/companies.repository.ts";

function setup() {
  const repository: Repository = {
    companies: vi.fn().mockResolvedValue([{ id: 1, name: "Company AB" }]),
    dashboard: vi
      .fn()
      .mockResolvedValue({ id: 1, name: "Company AB", transactions: [] }),
    activateCard: vi.fn().mockResolvedValue(true),
  };
  const checkDatabaseReadiness = vi.fn().mockResolvedValue(undefined);
  return {
    app: createApp(repository, checkDatabaseReadiness),
    repository,
    checkDatabaseReadiness,
  };
}

describe("API", () => {
  it("serves Swagger UI and an OpenAPI document generated from route comments", async () => {
    const { app } = setup();
    const ui = await request(app).get("/api/docs/");
    expect(ui.status).toBe(200);
    expect(ui.text).toContain("swagger-ui");

    const spec = await request(app).get("/api/openapi.json");
    expect(spec.status).toBe(200);
    expect(spec.body.openapi).toBe("3.0.3");
    expect(Object.keys(spec.body.paths).sort()).toEqual([
      "/api/companies",
      "/api/companies/{id}/card/activate",
      "/api/companies/{id}/dashboard",
      "/api/health",
      "/api/ready",
    ]);
    expect(spec.body.paths["/api/companies/{id}/card/activate"].post.responses["404"]).toBeDefined();
    expect(spec.body.components.schemas.Dashboard).toBeDefined();
  });

  it("reports API liveness and database readiness", async () => {
    const { app } = setup();
    expect((await request(app).get("/api/health")).body).toEqual({
      status: "ok",
    });
    const response = await request(app).get("/api/ready");
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
  });

  it("reports database unavailability without exposing the underlying error", async () => {
    const { app, checkDatabaseReadiness } = setup();
    checkDatabaseReadiness.mockRejectedValue(new Error("database credentials"));
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      const response = await request(app).get("/api/ready");
      expect(response.status).toBe(503);
      expect(response.body).toEqual({ error: "Database unavailable" });
      expect((await request(app).get("/api/health")).status).toBe(200);
      expect(log).toHaveBeenCalled();
    } finally {
      log.mockRestore();
    }
  });

  it("returns JSON errors for malformed, oversized, and unsupported bodies and unknown routes", async () => {
    const { app } = setup();
    const malformed = await request(app)
      .post("/api/companies/1/card/activate")
      .set("Content-Type", "application/json")
      .set("Origin", "http://localhost:5173")
      .send("{");
    expect(malformed.status).toBe(400);
    expect(malformed.body).toEqual({ error: "Invalid JSON" });
    expect(malformed.headers["access-control-allow-origin"]).toBe("*");
    const oversized = await request(app)
      .post("/api/companies/1/card/activate")
      .send({ text: "x".repeat(103000) });
    expect(oversized.status).toBe(413);
    expect(oversized.body).toEqual({ error: "Request body too large" });
    const unsupported = await request(app)
      .post("/api/companies/1/card/activate")
      .set("Content-Type", "application/json; charset=iso-8859-1")
      .send("{}");
    expect(unsupported.status).toBe(415);
    expect(unsupported.body).toEqual({ error: "Unsupported request encoding" });
    const missing = await request(app).get("/api/missing");
    expect(missing.status).toBe(404);
    expect(missing.body).toEqual({ error: "Route not found" });
  });

  it("returns companies and the selected dashboard", async () => {
    const { app, repository } = setup();
    expect((await request(app).get("/api/companies")).body).toEqual([
      { id: 1, name: "Company AB" },
    ]);
    expect(
      (await request(app).get("/api/companies/1/dashboard")).body.name,
    ).toBe("Company AB");
    expect(repository.dashboard).toHaveBeenCalledWith(1);
  });

  it("rejects invalid IDs and missing companies", async () => {
    const { app, repository } = setup();
    vi.mocked(repository.dashboard).mockResolvedValue(null);
    expect(
      (await request(app).get("/api/companies/nope/dashboard")).status,
    ).toBe(400);
    expect(
      (await request(app).get("/api/companies/nope/dashboard")).body,
    ).toEqual({ error: "Invalid company ID" });
    expect(
      (await request(app).post("/api/companies/0/card/activate")).status,
    ).toBe(400);
    expect((await request(app).get("/api/companies/42/dashboard")).status).toBe(
      404,
    );
    expect(
      (await request(app).get("/api/companies/42/dashboard")).body,
    ).toEqual({
      error: "Company not found",
    });
    vi.mocked(repository.activateCard).mockResolvedValue(false);
    expect(
      (await request(app).post("/api/companies/42/card/activate")).status,
    ).toBe(404);
  });

  it("activates the selected demo card", async () => {
    const { app, repository } = setup();
    const response = await request(app).post("/api/companies/1/card/activate");
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ active: true });
    expect(repository.activateCard).toHaveBeenCalledWith(1);
  });

  it("reports database errors instead of returning success", async () => {
    const { app, repository } = setup();
    vi.mocked(repository.companies).mockRejectedValue(
      new Error("database unavailable"),
    );
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const response = await request(app).get("/api/companies");
    expect(response.status).toBe(500);
    expect(response.body).toEqual({ error: "An unexpected error occurred" });
    log.mockRestore();
  });
});

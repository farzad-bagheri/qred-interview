import cors from "cors";
import express from "express";
import swaggerUi from "swagger-ui-express";

import type { Repository } from "./repository/companies.repository.ts";
import { createCompaniesRouter } from "./routes/companies.route.ts";
import { createCompaniesService } from "./services/companies.service.ts";
import { openApiSpec } from "./swagger.ts";
import { ApiError } from "./utils/api-error.ts";

export function createApp(
  repository: Repository,
  checkDatabaseReadiness: () => Promise<void>,
) {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/api/openapi.json", (_req, res) => {
    res.json(openApiSpec);
  });

  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));

  /**
   * @openapi
   * /api/health:
   *   get:
   *     tags: [Health]
   *     summary: Check whether the API is running
   *     responses:
   *       200:
   *         description: API is running
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Status'
   */
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  /**
   * @openapi
   * /api/ready:
   *   get:
   *     tags: [Health]
   *     summary: Check database readiness
   *     responses:
   *       200:
   *         description: Database is available
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Status'
   *       503:
   *         description: Database is unavailable
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   */
  app.get("/api/ready", async (_req, res) => {
    try {
      await checkDatabaseReadiness();
    } catch (error) {
      throw new ApiError(503, "Database unavailable", { cause: error });
    }
    res.json({ status: "ok" });
  });

  app.use(
    "/api/companies",
    createCompaniesRouter(createCompaniesService(repository)),
  );

  app.use((_req, _res, next) => {
    next(new ApiError(404, "Route not found"));
  });

  app.use(
    (
      error: unknown,
      _req: express.Request,
      res: express.Response,
      next: express.NextFunction,
    ) => {
      if (res.headersSent) {
        next(error);
        return;
      }
      if (error instanceof ApiError) {
        if (error.status >= 500) console.error("API error:", error);
        res.status(error.status).json({ error: error.message });
        return;
      }
      // Handle body parsing and encoding errors explicitly before falling back to generic 500
      if (typeof error === "object" && error !== null && "type" in error) {
        if (error.type === "entity.parse.failed") {
          res.status(400).json({ error: "Invalid JSON" });
          return;
        }
        if (error.type === "entity.too.large") {
          res.status(413).json({ error: "Request body too large" });
          return;
        }
        if (
          error.type === "charset.unsupported" ||
          error.type === "encoding.unsupported"
        ) {
          res.status(415).json({ error: "Unsupported request encoding" });
          return;
        }
      }
      console.error("API error:", error);
      res.status(500).json({ error: "An unexpected error occurred" });
    },
  );

  return app;
}

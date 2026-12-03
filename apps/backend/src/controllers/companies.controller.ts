import type { Request, Response } from "express";
import type { CompaniesService } from "../services/companies.service.ts";
import { getSafeId } from "../utils/index.ts";
import { ApiError } from "../utils/api-error.ts";

export function createCompaniesController(service: CompaniesService) {
  return {
    /** List all companies */
    async list(_req: Request, res: Response) {
      res.json(await service.list());
    },

    /** Get the dashboard for a specific company */
    async dashboard(req: Request, res: Response) {
      const id = getSafeId(req.params.id);
      if (!id.success) {
        throw new ApiError(400, "Invalid company ID");
      }

      const dashboard = await service.dashboard(id.data);
      if (!dashboard) {
        throw new ApiError(404, "Company not found");
      }

      res.json(dashboard);
    },

    /** Activate the card for a specific company */
    async activateCard(req: Request, res: Response) {
      const id = getSafeId(req.params.id);
      if (!id.success) {
        throw new ApiError(400, "Invalid company ID");
      }

      if (!(await service.activateCard(id.data))) {
        throw new ApiError(404, "Company not found");
      }
      res.json({ active: true });
    },
  };
}

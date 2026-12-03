import { Router } from "express";
import { createCompaniesController } from "../controllers/companies.controller.ts";
import type { CompaniesService } from "../services/companies.service.ts";

/**
 * @openapi
 * components:
 *   schemas:
 *     Status:
 *       type: object
 *       required: [status]
 *       properties:
 *         status:
 *           type: string
 *           enum: [ok]
 *     Error:
 *       type: object
 *       required: [error]
 *       properties:
 *         error:
 *           type: string
 *     Company:
 *       type: object
 *       required: [id, name]
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: Company AB
 *     Transaction:
 *       type: object
 *       required: [id, merchant, category, amount, date]
 *       properties:
 *         id:
 *           type: integer
 *         merchant:
 *           type: string
 *         category:
 *           type: string
 *         amount:
 *           type: integer
 *           description: Amount in öre
 *         date:
 *           type: string
 *           format: date
 *     Dashboard:
 *       allOf:
 *         - $ref: '#/components/schemas/Company'
 *         - type: object
 *           required: [cardLastFour, cardActive, spendingLimit, remainingSpend, invoiceAmount, invoiceDue, transactions]
 *           properties:
 *             cardLastFour:
 *               type: string
 *               example: '4829'
 *             cardActive:
 *               type: boolean
 *             spendingLimit:
 *               type: integer
 *               description: Amount in öre
 *             remainingSpend:
 *               type: integer
 *               description: Amount in öre
 *             invoiceAmount:
 *               type: integer
 *               description: Amount in öre
 *             invoiceDue:
 *               type: string
 *               format: date
 *             transactions:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Transaction'
 *   parameters:
 *     CompanyId:
 *       in: path
 *       name: id
 *       required: true
 *       description: Positive company ID
 *       schema:
 *         type: integer
 *         minimum: 1
 *         maximum: 2147483647
 *   responses:
 *     InvalidCompanyId:
 *       description: Invalid company ID
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Error'
 *     CompanyNotFound:
 *       description: Company not found
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Error'
 *     ServerError:
 *       description: Unexpected server error
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Error'
 */
export function createCompaniesRouter(service: CompaniesService) {
  const router = Router();
  const controller = createCompaniesController(service);

  /**
   * @openapi
   * /api/companies:
   *   get:
   *     tags: [Companies]
   *     summary: List companies
   *     responses:
   *       200:
   *         description: Companies
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Company'
   *       500:
   *         $ref: '#/components/responses/ServerError'
   */
  router.get("/", controller.list);
  /**
   * @openapi
   * /api/companies/{id}/dashboard:
   *   get:
   *     tags: [Companies]
   *     summary: Get a company dashboard and its transactions
   *     parameters:
   *       - $ref: '#/components/parameters/CompanyId'
   *     responses:
   *       200:
   *         description: Company dashboard
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Dashboard'
   *       400:
   *         $ref: '#/components/responses/InvalidCompanyId'
   *       404:
   *         $ref: '#/components/responses/CompanyNotFound'
   *       500:
   *         $ref: '#/components/responses/ServerError'
   */
  router.get("/:id/dashboard", controller.dashboard);
  /**
   * @openapi
   * /api/companies/{id}/card/activate:
   *   post:
   *     tags: [Companies]
   *     summary: Activate a demo card
   *     description: Updates demo data only; no real card is activated.
   *     parameters:
   *       - $ref: '#/components/parameters/CompanyId'
   *     responses:
   *       200:
   *         description: Demo card activated
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               required: [active]
   *               properties:
   *                 active:
   *                   type: boolean
   *                   enum: [true]
   *       400:
   *         $ref: '#/components/responses/InvalidCompanyId'
   *       404:
   *         $ref: '#/components/responses/CompanyNotFound'
   *       500:
   *         $ref: '#/components/responses/ServerError'
   */
  router.post("/:id/card/activate", controller.activateCard);

  return router;
}

import { z } from "zod";

export const companySchema = z.object({
  id: z.number().int().positive(),
  name: z.string(),
});

export const dashboardSchema = companySchema.extend({
  cardLastFour: z.string().regex(/^\d{4}$/),
  cardActive: z.boolean(),
  spendingLimit: z.number().int().positive(),
  remainingSpend: z.number().int().nonnegative(),
  invoiceAmount: z.number().int().nonnegative(),
  invoiceDue: z.iso.date(),
  transactions: z.array(
    z.object({
      id: z.number().int().positive(),
      merchant: z.string(),
      category: z.string(),
      amount: z.number().int().positive(),
      date: z.iso.date(),
    }),
  ),
});

export const activateSchema = z.object({ active: z.literal(true) });

export type Company = z.infer<typeof companySchema>;
export type Dashboard = z.infer<typeof dashboardSchema>;
export type Transaction = Dashboard["transactions"][number];
export type ActivateResult = z.infer<typeof activateSchema>;

export type RequestOptions = { signal?: AbortSignal };

export interface QredApi {
  /** GET /api/companies */
  companies(options?: RequestOptions): Promise<Company[]>;
  /** GET /api/companies/:id/dashboard */
  dashboard(id: number, options?: RequestOptions): Promise<Dashboard>;
  /** POST /api/companies/:id/card/activate */
  activate(id: number): Promise<ActivateResult>;
}

import { z } from "zod";

const idSchema = z.coerce.number().int().positive().max(2147483647);

type SafeIdResult =
  | {
      success: true;
      data: number;
    }
  | {
      success: false;
      error: z.ZodError | null;
    };

export const getSafeId = (id: unknown): SafeIdResult => {
  const result = idSchema.safeParse(id);
  return result.success
    ? {
        success: true,
        data: result.data,
      }
    : {
        success: false,
        error: result.error,
      };
};

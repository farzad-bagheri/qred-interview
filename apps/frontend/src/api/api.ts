import axios from "axios";
import { z } from "zod";
import type { QredApi, RequestOptions } from "./api.types";
import { activateSchema, companySchema, dashboardSchema } from "./api.types";

export const http = axios.create();

// Validates every response against its schema so the runtime shape matches the declared type.
const request = {
  async get<T>(
    url: string,
    schema: z.ZodType<T>,
    { signal }: RequestOptions = {},
  ): Promise<T> {
    const { data } = await http.get<T>(url, signal ? { signal } : {});
    return schema.parse(data);
  },

  async post<T>(
    url: string,
    schema: z.ZodType<T>,
    body?: unknown,
    { signal }: RequestOptions = {},
  ): Promise<T> {
    const { data } = await http.post<T>(url, body, signal ? { signal } : {});
    return schema.parse(data);
  },
};

export const api: QredApi = {
  companies: (options) =>
    request.get("/api/companies", z.array(companySchema), options),
  dashboard: (id, options) =>
    request.get(`/api/companies/${id}/dashboard`, dashboardSchema, options),
  activate: (id) =>
    request.post(`/api/companies/${id}/card/activate`, activateSchema),
};

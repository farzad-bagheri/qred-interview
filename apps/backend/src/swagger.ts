import { fileURLToPath } from "node:url";
import swaggerJsdoc from "swagger-jsdoc";

const extension = import.meta.url.endsWith(".ts") ? "ts" : "js";

export const openApiSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Qred dashboard demo API",
      version: "1.0.0",
      description: "Local demo API. All data is fictional; card activation does not perform a real financial operation.",
    },
  },
  apis: [
    fileURLToPath(new URL(`./app.${extension}`, import.meta.url)),
    fileURLToPath(new URL(`./routes/companies.route.${extension}`, import.meta.url)),
  ],
  failOnErrors: true,
});

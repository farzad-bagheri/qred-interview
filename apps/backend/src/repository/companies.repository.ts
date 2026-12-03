import type { Pool } from "pg";
import type {
  CompanyBase,
  Company,
  Transaction,
  DashboardData,
} from "./types.ts";

/**
 * Retrieves all companies from the database.
 * @param pool The database connection pool used to execute queries.
 * @returns A promise that resolves to an array of CompanyBase objects representing all companies in the database.
 */
const getCompanies = async (pool: Pool) => {
  const { rows } = await pool.query<CompanyBase>(
    "SELECT id, name FROM companies ORDER BY name",
  );
  return rows;
};

/**
 * Retrieves a company by its ID from the database.
 * @param pool The database connection pool used to execute queries.
 * @param id The ID of the company to retrieve.
 * @returns A promise that resolves to the company object if found, or null if not found.
 */
const getCompanyById = async (pool: Pool, id: number) => {
  const { rows } = await pool.query<Company>(
    `SELECT id, name, card_last_four AS "cardLastFour", card_active AS "cardActive",
      spending_limit AS "spendingLimit", remaining_spend AS "remainingSpend",
      invoice_amount AS "invoiceAmount", to_char(invoice_due, 'YYYY-MM-DD') AS "invoiceDue"
      FROM companies WHERE id = $1`,
    [id],
  );
  return rows[0] ?? null;
};

/**
 * Activates the card for a specific company in the database.
 * @param pool The database connection pool used to execute queries.
 * @param id The ID of the company whose card should be activated.
 * @returns A promise that resolves to a boolean indicating whether the card was successfully activated.
 */
const activateCompanyCard = async (pool: Pool, id: number) => {
  const result = await pool.query(
    "UPDATE companies SET card_active = true WHERE id = $1 RETURNING id",
    [id],
  );
  return (result.rowCount ?? 0) > 0;
};

const getCompanyTransactions = async (pool: Pool, companyId: number) => {
  const { rows } = await pool.query<Transaction>(
    `SELECT id, merchant, category, amount, to_char(transaction_date, 'YYYY-MM-DD') AS date
      FROM transactions WHERE company_id = $1 ORDER BY transaction_date DESC, id DESC`,
    [companyId],
  );
  return rows;
};

export function createRepository(pool: Pool) {
  return {
    /**
     * Gets all companies from the database.
     * @returns A promise that resolves to an array of CompanyBase objects representing all companies in the database.
     */
    async companies() {
      return getCompanies(pool);
    },

    /**
     * Gets the dashboard data for a specific company, including its transactions.
     * @param id The ID of the company.
     * @returns A promise that resolves to an object containing the company data and its transactions, or null if the company does not exist.
     */
    async dashboard(id: number): Promise<DashboardData | null> {
      const company = await getCompanyById(pool, id);
      if (!company) return null;
      const transactions = await getCompanyTransactions(pool, id);
      return { ...company, transactions };
    },

    /**
     * Activates the card for a specific company.
     * @param id The ID of the company.
     * @returns A promise that resolves to a boolean indicating whether the card was successfully activated.
     */
    async activateCard(id: number) {
      return activateCompanyCard(pool, id);
    },
  };
}

/**
 * Represents the repository object returned by the createRepository function, providing methods to interact with the companies and transactions data in the database.
 */
export type Repository = ReturnType<typeof createRepository>;

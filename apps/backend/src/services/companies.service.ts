import type { Repository } from '../repository/companies.repository.ts';

export function createCompaniesService(repository: Repository) {
  return {
    /**
     * Lists all companies.
     * @returns A promise that resolves to an array of companies.
     */
    list: () => repository.companies(),
    /**
     * Gets the dashboard data for a specific company.
     * @param id The ID of the company.
     * @returns A promise that resolves to an object containing the company data and its transactions, or null if the company does not exist.
     */
    dashboard: (id: number) => repository.dashboard(id),
    /**
     * Activates the card for a specific company.
     * @param id The ID of the company.
     * @returns A promise that resolves to a boolean indicating whether the card was successfully activated.
     */
    activateCard: (id: number) => repository.activateCard(id),
  };
}

/**
 * Represents the service providing methods to interact with companies and their associated data.
 */
export type CompaniesService = ReturnType<typeof createCompaniesService>;
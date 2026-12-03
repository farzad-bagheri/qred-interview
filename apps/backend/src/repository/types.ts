export interface CompanyBase{
    id: number;
    name: string;
}

export interface Company extends CompanyBase {
  cardLastFour: string;
  cardActive: boolean;
  spendingLimit: number;
  remainingSpend: number;
  invoiceAmount: number;
  invoiceDue: string;
}

export interface Transaction {
  id: number;
  merchant: string;
  category: string;
  amount: number;
  date: string;
}

export interface DashboardData extends Company {
  transactions: Transaction[];
}
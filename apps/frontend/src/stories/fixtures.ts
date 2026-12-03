import type { Company, Dashboard } from '../api';

export const companies: Company[] = [
  { id: 1, name: 'Company AB' },
  { id: 2, name: 'Second Company AB' },
];

export const dashboard: Dashboard = {
  id: 1,
  name: 'Company AB',
  cardLastFour: '4829',
  cardActive: false,
  spendingLimit: 1000000,
  remainingSpend: 540000,
  invoiceAmount: 460000,
  invoiceDue: '2026-12-28',
  transactions: [
    { id: 1, merchant: 'Adobe', category: 'Software', amount: 64900, date: '2026-12-02' },
    { id: 2, merchant: 'Urban Deli', category: 'Food & drink', amount: 28500, date: '2026-12-01' },
    { id: 3, merchant: 'SL', category: 'Travel', amount: 4200, date: '2026-11-29' },
    { id: 4, merchant: 'Notion', category: 'Software', amount: 12000, date: '2026-11-27' },
  ],
};

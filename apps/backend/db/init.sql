CREATE TABLE companies (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL,
  card_last_four text NOT NULL CHECK (card_last_four ~ '^[0-9]{4}$'),
  card_active boolean NOT NULL DEFAULT false,
  spending_limit integer NOT NULL CHECK (spending_limit > 0),
  remaining_spend integer NOT NULL CHECK (remaining_spend >= 0),
  invoice_amount integer NOT NULL CHECK (invoice_amount >= 0),
  invoice_due date NOT NULL
);

CREATE TABLE transactions (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  company_id integer NOT NULL REFERENCES companies(id),
  merchant text NOT NULL,
  category text NOT NULL,
  amount integer NOT NULL CHECK (amount > 0),
  transaction_date date NOT NULL
);

INSERT INTO companies (name, card_last_four, spending_limit, remaining_spend, invoice_amount, invoice_due)
VALUES ('Company AB', '4829', 1000000, 540000, 460000, '2026-12-28');

INSERT INTO transactions (company_id, merchant, category, amount, transaction_date) VALUES
  (1, 'Adobe', 'Software', 64900, '2026-12-02'),
  (1, 'Urban Deli', 'Food & drink', 28500, '2026-12-01'),
  (1, 'SL', 'Travel', 4200, '2026-11-29'),
  (1, 'Notion', 'Software', 12000, '2026-11-27'),
  (1, 'Office Depot', 'Office supplies', 38900, '2026-11-24'),
  (1, 'SJ', 'Travel', 79500, '2026-11-21');

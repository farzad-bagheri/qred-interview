import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { dashboard } from '../stories/fixtures';
import { TransactionsSection } from './TransactionsSection';

const meta = {
  component: TransactionsSection,
  args: { transactions: dashboard.transactions, showAll: false, onToggleShowAll: fn() },
} satisfies Meta<typeof TransactionsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByText('Notion')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: 'View 1 more transactions' }));
    await expect(args.onToggleShowAll).toHaveBeenCalled();
  },
};

export const Expanded: Story = { args: { showAll: true } };

export const Empty: Story = { args: { transactions: [] } };

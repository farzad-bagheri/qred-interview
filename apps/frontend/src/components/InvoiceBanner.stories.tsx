import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { dashboard } from '../stories/fixtures';
import { InvoiceBanner } from './InvoiceBanner';

const meta = {
  component: InvoiceBanner,
  args: { dashboard, activePanel: null, onToggle: fn(), onClose: fn() },
} satisfies Meta<typeof InvoiceBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Expanded: Story = { args: { activePanel: 'invoice' } };

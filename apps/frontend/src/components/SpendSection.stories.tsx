import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { dashboard } from '../stories/fixtures';
import { SpendSection } from './SpendSection';

const meta = {
  component: SpendSection,
  args: { dashboard, activePanel: null, onToggle: fn(), onClose: fn() },
} satisfies Meta<typeof SpendSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NothingLeft: Story = { args: { dashboard: { ...dashboard, remainingSpend: 0 } } };

export const DetailsOpen: Story = { args: { activePanel: 'spend' } };

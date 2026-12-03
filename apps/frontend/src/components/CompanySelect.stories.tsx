import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { companies } from '../stories/fixtures';
import { CompanySelect } from './CompanySelect';

const meta = {
  component: CompanySelect,
  args: { companies, value: 1, onChange: fn() },
} satisfies Meta<typeof CompanySelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Loading: Story = { args: { companies: [], value: null } };

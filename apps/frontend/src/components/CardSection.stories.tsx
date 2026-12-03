import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { dashboard } from '../stories/fixtures';
import { CardSection } from './CardSection';

const meta = {
  component: CardSection,
  args: { dashboard, activePanel: null, onToggle: fn(), onClose: fn() },
} satisfies Meta<typeof CardSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inactive: Story = {};

export const Active: Story = { args: { dashboard: { ...dashboard, cardActive: true } } };

export const DetailsOpen: Story = { args: { activePanel: 'card' } };

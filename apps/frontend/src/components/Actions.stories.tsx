import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Actions } from './Actions';

const meta = {
  component: Actions,
  args: {
    cardActive: false,
    activating: false,
    onActivate: fn(),
    activePanel: null,
    onToggle: fn(),
    onClose: fn(),
  },
} satisfies Meta<typeof Actions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Activating: Story = { args: { activating: true } };

export const Activated: Story = { args: { cardActive: true } };

export const SupportOpen: Story = { args: { activePanel: 'support' } };

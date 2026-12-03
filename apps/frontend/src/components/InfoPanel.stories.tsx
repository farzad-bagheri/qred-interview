import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { InfoPanel } from './InfoPanel';

const meta = {
  component: InfoPanel,
  args: { title: 'Demo support', onClose: fn(), children: 'This is a demo dashboard.' },
} satisfies Meta<typeof InfoPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

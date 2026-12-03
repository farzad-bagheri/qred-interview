import type { Preview } from '@storybook/react-vite';
import '../src/style.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Color theme',
      toolbar: { icon: 'circlehollow', items: ['light', 'dark'], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, { globals }) => {
      document.documentElement.classList.toggle('dark', globals.theme === 'dark');
      return (
        <div className="bg-[#f7f8f6] p-6 text-[#172620] dark:bg-[#101814] dark:text-[#edf5ef]">
          <Story />
        </div>
      );
    },
  ],
};

export default preview;

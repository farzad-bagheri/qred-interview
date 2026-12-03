import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { error: Error | null };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled UI error:', error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div role="alert" className="mx-auto mt-20 max-w-md rounded-xl border border-red-300 bg-red-50 p-6 text-center text-red-800">
        <h1 className="text-lg font-semibold">Something went wrong</h1>
        <p className="mt-2 text-sm">An unexpected error occurred. Please reload the page.</p>
        <button type="button" className="mt-4 rounded-lg bg-red-800 px-4 py-2 text-sm font-semibold text-white" onClick={() => this.setState({ error: null })}>
          Try again
        </button>
      </div>
    );
  }
}

import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'Something unexpected happened.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#FFF7E8] px-4 text-[#232946]">
          <div className="max-w-md rounded-3xl bg-[#FFFDF9] p-8 text-center shadow-lg ring-1 ring-[#232946]/10">
            <p className="text-3xl" aria-hidden="true">
              🌙
            </p>
            <h1 className="font-display mt-3 text-2xl font-extrabold text-[#1E2A5A]">
              Oops, Bobo dropped a page
            </h1>
            <p className="mt-2 text-sm text-[#232946]/80">
              Please reload the page to return to Bobo Bedtime Stories.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-full bg-[#FF7B8A] px-6 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#ff6678] cursor-pointer"
            >
              Reload Storybook
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

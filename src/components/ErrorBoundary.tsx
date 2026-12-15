import { Component, type ErrorInfo, type ReactNode } from 'react';
import { UI_COPY } from '../i18n/translations';
import type { Language } from '../types';

interface ErrorBoundaryProps {
  lang: Language;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorDetail: string | null;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorDetail: null,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorDetail: error.message || null,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error boundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      const t = UI_COPY[this.props.lang].errorBoundary;
      return (
        <div className="min-h-screen bg-[#050507] obsidian-smoke flex items-center justify-center p-6">
          <div className="max-w-md w-full obsidian-surface rounded-xl p-8 space-y-4">
            <h1 className="font-serif text-2xl font-medium text-white">
              {t.heading}
            </h1>
            <p className="text-sm leading-relaxed text-zinc-400">{t.body}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-full transition-colors cursor-pointer"
            >
              {t.reload}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

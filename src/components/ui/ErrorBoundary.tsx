import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { Link } from '@/lib/navigation';
import { AlertCircle, RotateCcw, Home } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application boundary error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050B16] text-slate-100 flex items-center justify-center px-4 py-16">
          <div className="max-w-lg w-full peach-glass-card rounded-3xl p-8 sm:p-12 text-center space-y-6">
            <div className="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-400/35 text-rose-300 mx-auto flex items-center justify-center">
              <AlertCircle className="w-7 h-7" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
              Unexpected Interface Error
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              A temporary rendering error interrupted this view. You can retry loading the screen or return safely to the homepage.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-white text-[#0A1628] hover:bg-cyan-100 text-xs sm:text-sm font-semibold transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Try Again</span>
              </button>
              <Link
                href="/"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full border border-white/25 text-white hover:bg-white/10 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Home className="w-4 h-4" />
                <span>Return Home</span>
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log for diagnostics; wire up to an error-reporting service if needed.
    console.error("StaySense AI render error:", error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      const { darkMode = true } = this.props;
      return (
        <div className={`flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center ${darkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"}`}>
          <div className="text-4xl">⚠️</div>
          <h1 className="text-2xl font-semibold">Something went wrong</h1>
          <p className={`max-w-md text-sm leading-6 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
            An unexpected error occurred while rendering this page. You can try again, or head back to the homepage.
          </p>
          {process.env.NODE_ENV === 'development' && this.state.error && (
            <details className={`mt-4 max-w-lg text-left rounded-lg border p-4 text-xs ${darkMode ? "border-slate-700 bg-slate-900 text-slate-300" : "border-slate-200 bg-white text-slate-700"}`}>
              <summary className="cursor-pointer font-semibold">Error details (development only)</summary>
              <pre className="mt-2 overflow-auto whitespace-pre-wrap">
                {this.state.error.toString()}
                {this.state.errorInfo && this.state.errorInfo.componentStack}
              </pre>
            </details>
          )}
          <div className="mt-2 flex gap-3">
            <button
              type="button"
              onClick={this.handleReset}
              className="min-h-[44px] rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-orange-400"
            >
              Try again
            </button>
            <button
              type="button"
              onClick={this.handleReload}
              className={`min-h-[44px] rounded-full border px-5 py-2 text-sm font-semibold transition ${darkMode ? "border-white/20 text-slate-200 hover:bg-white/10" : "border-slate-300 text-slate-700 hover:bg-slate-100"}`}
            >
              Reload page
            </button>
            <a
              href="/"
              className={`flex min-h-[44px] items-center rounded-full border px-5 py-2 text-sm font-semibold transition ${darkMode ? "border-white/20 text-slate-200 hover:bg-white/10" : "border-slate-300 text-slate-700 hover:bg-slate-100"}`}
            >
              Go home
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

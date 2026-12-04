import { Component } from "react";

export class AppErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("Application rendering failed", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-muted px-4">
          <div className="max-w-lg rounded-3xl bg-white p-8 text-center shadow-card">
            <h1 className="text-2xl font-bold">We could not load this page</h1>
            <p className="mt-3 text-muted-foreground">
              Please refresh the page. For urgent medical help, call the hospital directly.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full gradient-brand px-6 py-3 font-semibold text-white"
            >
              Refresh page
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

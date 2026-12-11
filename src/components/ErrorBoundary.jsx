import { Component } from 'react';

/**
 * ErrorBoundary
 * Wraps the 3D <Globe> so that if anything inside it throws — most
 * commonly a texture failing to load (e.g. a blocked/CORS-restricted
 * image, or no internet on first run) — only the globe panel shows a
 * recovery message instead of the entire app unmounting to a blank page.
 *
 * This matters specifically for Suspense + useTexture: a REJECTED texture
 * promise is thrown as an error on the next render, and without a boundary
 * here React has nothing to catch it, so the whole component tree below
 * the nearest boundary (previously: none) unmounts.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    // eslint-disable-next-line no-console
    console.error('Globe failed to render:', error);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
    this.props.onRetry && this.props.onRetry();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-space-black text-center px-6">
          <p className="text-sm text-gold/90 font-display tracking-wide">
            The 3D surface couldn't load — this is usually a network or
            texture issue, not a bug in your setup.
          </p>
          <p className="text-xs text-slate-500 max-w-sm">
            Check your internet connection (textures stream from the web on
            first load), then try again.
          </p>
          <button
            onClick={this.handleRetry}
            className="mt-2 px-4 py-2 rounded-lg bg-gold/15 border border-gold/40 text-gold-light text-xs font-display tracking-wide hover:bg-gold/25 transition"
          >
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

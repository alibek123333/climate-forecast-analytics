// Presenter: renders loading / error / content for any async slice.
export default function AsyncBoundary({ status, error, onRetry, children }) {
  if (status === 'loading' || status === 'idle') {
    return <p className="state state-loading" role="status">Loading data…</p>;
  }
  if (status === 'failed') {
    return (
      <div className="state state-error" role="alert">
        <p>Could not load data. {error}</p>
        <button onClick={onRetry}>Retry</button>
      </div>
    );
  }
  return children;
}

export default function MetricCards({ metrics }) {
  if (!metrics) return <p className="muted">No experiment has been run for this model yet.</p>;
  return (
    <dl className="metrics">
      <div><dt>RMSE</dt><dd>{metrics.rmse}</dd></div>
      <div><dt>MAE</dt><dd>{metrics.mae}</dd></div>
      <div><dt>R²</dt><dd>{metrics.r2}</dd></div>
    </dl>
  );
}

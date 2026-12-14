import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchForecast } from './dashboardSlice';
import { MODELS } from '../../shared/api/mockApi';
import AsyncBoundary from '../../shared/components/AsyncBoundary';
import ForecastChart from './ForecastChart';
import MetricCards from './MetricCards';

export default function DashboardContainer() {
  const dispatch = useDispatch();
  const { modelId, series, metrics, status, error } = useSelector((s) => s.dashboard);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchForecast(modelId));
  }, [status, modelId, dispatch]);

  const modelLabel = MODELS.find((m) => m.id === modelId)?.label;

  return (
    <section>
      <h2>Temperature anomaly forecast: {modelLabel}</h2>
      <AsyncBoundary status={status} error={error} onRetry={() => dispatch(fetchForecast(modelId))}>
        <MetricCards metrics={metrics} />
        <ForecastChart series={series} />
      </AsyncBoundary>
    </section>
  );
}

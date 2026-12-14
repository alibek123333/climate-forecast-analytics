import { useDispatch, useSelector } from 'react-redux';
import { fetchDataSources, toggleDataSource } from './dataSourcesSlice';
import { useLoadOnMount } from '../../shared/hooks/useLoadOnMount';
import AsyncBoundary from '../../shared/components/AsyncBoundary';
import DataSourceList from './DataSourceList';

export default function DataSourcesContainer() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((s) => s.dataSources);
  useLoadOnMount(status, fetchDataSources);

  return (
    <section>
      <h2>Data sources (modalities)</h2>
      <AsyncBoundary status={status} error={error} onRetry={() => dispatch(fetchDataSources())}>
        <DataSourceList items={items} onToggle={(id) => dispatch(toggleDataSource(id))} />
      </AsyncBoundary>
    </section>
  );
}

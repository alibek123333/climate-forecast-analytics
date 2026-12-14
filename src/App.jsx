import { Routes, Route } from 'react-router-dom';
import Layout from './shared/components/Layout';
import DashboardContainer from './features/dashboard/DashboardContainer';
import ExperimentsContainer from './features/experiments/ExperimentsContainer';
import DataSourcesContainer from './features/dataSources/DataSourcesContainer';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<DashboardContainer />} />
        <Route path="/experiments" element={<ExperimentsContainer />} />
        <Route path="/data-sources" element={<DataSourcesContainer />} />
      </Route>
    </Routes>
  );
}

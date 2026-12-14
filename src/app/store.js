import { configureStore } from '@reduxjs/toolkit';
import dashboardReducer from '../features/dashboard/dashboardSlice';
import experimentsReducer from '../features/experiments/experimentsSlice';
import dataSourcesReducer from '../features/dataSources/dataSourcesSlice';

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    experiments: experimentsReducer,
    dataSources: dataSourcesReducer,
  },
});

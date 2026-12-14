import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../shared/api/mockApi';
import { experimentSelected } from '../../app/events';

export const fetchForecast = createAsyncThunk('dashboard/fetchForecast', async (modelId, { rejectWithValue }) => {
  try { return await api.getForecast(modelId); } catch (e) { return rejectWithValue(e.message); }
});

const slice = createSlice({
  name: 'dashboard',
  initialState: { modelId: 'fusion', series: [], metrics: null, status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchForecast.pending, (s) => { s.status = 'loading'; s.error = null; })
      .addCase(fetchForecast.fulfilled, (s, a) => { s.status = 'succeeded'; s.series = a.payload.series; s.metrics = a.payload.metrics; })
      .addCase(fetchForecast.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload; })
      // Communication with the Experiments feature goes through the shared event only
      .addCase(experimentSelected, (s, a) => { s.modelId = a.payload.modelId; s.status = 'idle'; });
  },
});

export default slice.reducer;

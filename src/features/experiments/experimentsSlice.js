import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../shared/api/mockApi';
import { experimentSelected } from '../../app/events';

export const fetchExperiments = createAsyncThunk('experiments/fetch', async (_, { rejectWithValue }) => {
  try { return await api.getExperiments(); } catch (e) { return rejectWithValue(e.message); }
});

export const createExperiment = createAsyncThunk('experiments/create', async (payload, { rejectWithValue }) => {
  try { return await api.createExperiment(payload); } catch (e) { return rejectWithValue(e.message); }
});

const slice = createSlice({
  name: 'experiments',
  initialState: { items: [], status: 'idle', error: null, creating: false, selectedId: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchExperiments.pending, (s) => { s.status = 'loading'; s.error = null; })
      .addCase(fetchExperiments.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload; })
      .addCase(fetchExperiments.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload; })
      .addCase(createExperiment.pending, (s) => { s.creating = true; })
      .addCase(createExperiment.fulfilled, (s, a) => { s.creating = false; s.items.push(a.payload); })
      .addCase(createExperiment.rejected, (s, a) => { s.creating = false; s.error = a.payload; })
      .addCase(experimentSelected, (s, a) => { s.selectedId = a.payload.id; });
  },
});

export default slice.reducer;

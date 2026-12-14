import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../shared/api/mockApi';

export const fetchDataSources = createAsyncThunk('dataSources/fetch', async (_, { rejectWithValue }) => {
  try { return await api.getDataSources(); } catch (e) { return rejectWithValue(e.message); }
});

export const toggleDataSource = createAsyncThunk('dataSources/toggle', async (id, { rejectWithValue }) => {
  try { return await api.toggleDataSource(id); } catch (e) { return rejectWithValue(e.message); }
});

const slice = createSlice({
  name: 'dataSources',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchDataSources.pending, (s) => { s.status = 'loading'; s.error = null; })
      .addCase(fetchDataSources.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload; })
      .addCase(fetchDataSources.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload; })
      .addCase(toggleDataSource.fulfilled, (s, a) => {
        const i = s.items.findIndex((x) => x.id === a.payload.id);
        if (i >= 0) s.items[i] = a.payload;
      })
      .addCase(toggleDataSource.rejected, (s, a) => { s.error = a.payload; });
  },
});

export default slice.reducer;

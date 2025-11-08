import { createSlice, PayloadAction } from '@reduxjs/toolkit'

const initialState = {
  items: [] as any[],
  loading: false,
  error: null as string | null,
  stats: null as any,
}

const slice = createSlice({
  name: 'songs',
  initialState,
  reducers: {
    fetchSongsRequest(state) { state.loading = true; state.error = null },
    fetchSongsSuccess(state, action: PayloadAction<any[]>) { state.loading = false; state.items = action.payload },
    fetchSongsFailure(state, action: PayloadAction<string>) { state.loading = false; state.error = action.payload },

    createSongRequest(state, action: PayloadAction<any>) { state.loading = true },
    createSongSuccess(state, action: PayloadAction<any>) { state.loading = false; state.items.unshift(action.payload) },
    createSongFailure(state, action: PayloadAction<string>) { state.loading = false; state.error = action.payload },

    updateSongRequest(state, action: PayloadAction<any>) { state.loading = true },
    updateSongSuccess(state, action: PayloadAction<any>) { state.loading = false; 
      state.items = state.items.map(i => i._id === action.payload._id ? action.payload : i)
    },
    updateSongFailure(state, action: PayloadAction<string>) { state.loading = false; state.error = action.payload },

    deleteSongRequest(state, action: PayloadAction<string>) { state.loading = true },
    deleteSongSuccess(state, action: PayloadAction<string>) { state.loading = false; state.items = state.items.filter(i => i._id !== action.payload) },
    deleteSongFailure(state, action: PayloadAction<string>) { state.loading = false; state.error = action.payload },

    fetchStatsRequest(state) { /* saga handles */ },
    fetchStatsSuccess(state, action: PayloadAction<any>) { state.stats = action.payload },
    fetchStatsFailure(state, action: PayloadAction<string>) { state.error = action.payload },
  }
})

export const {
  fetchSongsRequest, fetchSongsSuccess, fetchSongsFailure,
  createSongRequest, createSongSuccess, createSongFailure,
  updateSongRequest, updateSongSuccess, updateSongFailure,
  deleteSongRequest, deleteSongSuccess, deleteSongFailure,
  fetchStatsRequest, fetchStatsSuccess, fetchStatsFailure
} = slice.actions

export default slice.reducer

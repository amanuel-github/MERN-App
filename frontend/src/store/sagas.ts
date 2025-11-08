import { all, call, put, takeLatest } from 'redux-saga/effects'
import * as api from '../api/songApi'
import {
  fetchSongsRequest, fetchSongsSuccess, fetchSongsFailure,
  createSongRequest, createSongSuccess, createSongFailure,
  updateSongRequest, updateSongSuccess, updateSongFailure,
  deleteSongRequest, deleteSongSuccess, deleteSongFailure,
  fetchStatsRequest, fetchStatsSuccess, fetchStatsFailure
} from './songSlice'

function* fetchSongs() {
  try {
    const res = yield call(api.fetchSongs)
    yield put(fetchSongsSuccess(res.data))
  } catch (err: any) {
    yield put(fetchSongsFailure(err.message || 'Fetch failed'))
  }
}

function* createSong(action: any) {
  try {
    const res = yield call(api.createSong, action.payload)
    yield put(createSongSuccess(res.data))
    // refresh stats
    yield put({ type: fetchStatsRequest.type })
  } catch (err: any) {
    yield put(createSongFailure(err.message || 'Create failed'))
  }
}

function* updateSong(action: any) {
  try {
    const { id, data } = action.payload
    const res = yield call(api.updateSong, id, data)
    yield put(updateSongSuccess(res.data))
    yield put({ type: fetchStatsRequest.type })
  } catch (err: any) {
    yield put(updateSongFailure(err.message || 'Update failed'))
  }
}

function* deleteSong(action: any) {
  try {
    const id = action.payload
    yield call(api.deleteSong, id)
    yield put(deleteSongSuccess(id))
    yield put({ type: fetchStatsRequest.type })
  } catch (err: any) {
    yield put(deleteSongFailure(err.message || 'Delete failed'))
  }
}

function* fetchStats() {
  try {
    const res = yield call(api.fetchStats)
    yield put(fetchStatsSuccess(res.data))
  } catch (err: any) {
    yield put(fetchStatsFailure(err.message || 'Stats failed'))
  }
}

export default function* rootSaga() {
  yield all([
    takeLatest(fetchSongsRequest.type, fetchSongs),
    takeLatest(createSongRequest.type, createSong),
    takeLatest(updateSongRequest.type, updateSong),
    takeLatest(deleteSongRequest.type, deleteSong),
    takeLatest(fetchStatsRequest.type, fetchStats),
  ])
}

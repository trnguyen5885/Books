import { all } from 'redux-saga/effects';
import booksSaga from './features/home/saga';

export default function* rootSaga() {
  yield all([booksSaga()]);
}

import { all } from 'redux-saga/effects';
import { watchSearchBooks } from './bookSaga';

// Root Saga: Nơi tập hợp tất cả các sagas trong ứng dụng
export default function* rootSaga() {
  yield all([
    watchSearchBooks(),
  ]);
}
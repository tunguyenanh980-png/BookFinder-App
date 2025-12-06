import { call, put, takeLatest } from 'redux-saga/effects';
import { searchBooksApi } from '../axios/api';
import {
    SEARCH_BOOKS_REQUEST,
    searchBooksFailure,
    searchBooksSuccess
} from '../redux/actions';

// Worker Saga: Thực hiện công việc tìm kiếm
function* handleSearchBooks(action) {
  try {
    // action.payload chính là từ khóa tìm kiếm (query)
    const books = yield call(searchBooksApi, action.payload);
    yield put(searchBooksSuccess(books));
  } catch (error) {
    yield put(searchBooksFailure(error.message));
  }
}

// Watcher Saga: Lắng nghe hành động SEARCH_BOOKS_REQUEST
export function* watchSearchBooks() {
  // takeLatest: Nếu người dùng gõ liên tục, chỉ lấy lần cuối cùng
  yield takeLatest(SEARCH_BOOKS_REQUEST, handleSearchBooks);
}
import axios from 'axios';
import { call, put, takeLatest } from 'redux-saga/effects';
import { Books, booksActions } from './slice';

async function callListBooks(page: number, limit: number): Promise<Books[]> {
  try {
    const response = await axios.get<Books[]>(
      `http://localhost:4000/integration/api/books?page=${page}&limit=${limit}`,
    );

    return response.data;
  } catch (error) {
    console.log('fetch books error', error);
    throw error; // để saga biết đã xảy ra lỗi
  }
}

function* fetchListBooks(action: ReturnType<typeof booksActions.getListBooks>) {
  try {
    const page = action.payload.page;
    const limit = 10;
    const { data, total }: { data: Books[]; total: number } = yield call(
      callListBooks,
      page,
      limit,
    );

    if (!data) {
      throw new Error('Books not found not found');
    }

    yield put(
      booksActions.getListBooksSuccessfully({ data: data, total, page }),
    );
  } catch (error) {
    console.log('Fetch books error', error);
  }
}

export default function* booksSaga() {
  yield takeLatest(booksActions.getListBooks.type, fetchListBooks);
}

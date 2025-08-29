import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Books {
  id: number;
  title: string;
  author: string;
  genre: string;
  description: string;
  isbn: string;
  image: string;
  published: Date;
  publisher: string;
}

interface BOOKS_STATE {
  myBooksList: Books[];
  myBooksIsLoading: boolean;
  page: number;
  total: number;
}

const INITIAL_STATE: BOOKS_STATE = {
  myBooksList: [],
  myBooksIsLoading: false,
  page: 1,
  total: 0,
};

const booksSlice = createSlice({
  name: '@BOOKS',
  initialState: INITIAL_STATE,
  reducers: {
    getListBooks: (state, action: PayloadAction<{ page: number }>) => {
      state.myBooksIsLoading = true;
      state.page = action.payload.page;
    },
    getListBooksSuccessfully: (
      state,
      action: PayloadAction<{ data: Books[]; total: number; page: number }>,
    ) => {
      state.myBooksIsLoading = false;
      if (action.payload.page === 1) {
        state.myBooksList = action.payload.data;
      } else if (action.payload.data.length > 0) {
        state.myBooksList = [...state.myBooksList, ...action.payload.data];
      }

      state.page = action.payload.page;
      state.total = action.payload.total;
    },
  },
});

export const booksActions = booksSlice.actions;
const booksReducer = booksSlice.reducer;
export default booksReducer;

import { combineReducers } from '@reduxjs/toolkit';
import booksReducer from './features/home/slice';

const rootReducer = combineReducers({
  books: booksReducer,
});

export default rootReducer;

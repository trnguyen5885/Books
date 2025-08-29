/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { Provider } from 'react-redux';
import store from './src/redux/store';
import BooksList from './src/components/BooksList';

function App() {
  return (
    <Provider store={store}>
      <BooksList />
    </Provider>
  );
}

export default App;

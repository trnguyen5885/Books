import {
  FlatList,
  ListRenderItemInfo,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../redux/store';
import { Books, booksActions } from '../redux/features/home/slice';
import BookItem from './BookItem';

const BooksList = () => {
  const dispatcher = useDispatch<AppDispatch>();
  const { myBooksList, myBooksIsLoading, page, total } = useSelector(
    (state: RootState) => state.books,
  );

  useEffect(() => {
    dispatcher(booksActions.getListBooks({ page: 1 }));
  }, [dispatcher]);

  useEffect(() => {
    console.log('Component re-rendered, myBooksList:', myBooksList);
    console.log('Component re-rendered, page:', page);
  }, [page, myBooksList, myBooksIsLoading, total]);

  const loadMore = () => {
    // kiểm tra còn dữ liệu không trước khi load
    if (!myBooksIsLoading && myBooksList.length < total) {
      dispatcher(booksActions.getListBooks({ page: page + 1 }));
    }
  };

  const renderBookItem = ({ item }: ListRenderItemInfo<Books>) => {
    return <BookItem book={item} />;
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={myBooksList}
        renderItem={renderBookItem}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        keyExtractor={item => `${item.title}`}
        ListFooterComponent={
          myBooksIsLoading ? (
            <View style={{ padding: 10, alignItems: 'center' }}>
              <Text>Đang tải thêm...</Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default BooksList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

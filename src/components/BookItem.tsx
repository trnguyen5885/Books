import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';

interface Books {
  id: number;
  title: string;
  author: string;
  genre: string;
  description: string;
  isbn: string;
  //   image: string
  published: Date;
  publisher: string;
}

interface BookItemProps {
  book: Books;
  onPress?: (book: Books) => void;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.9;

const BookItem: React.FC<BookItemProps> = ({ book, onPress }) => {
  const handlePress = () => {
    if (onPress) {
      onPress(book);
    }
  };

  const truncateDescription = (
    text: string,
    maxLength: number = 100,
  ): string => {
    return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      activeOpacity={0.95}
    >
      {/* Genre Badge */}
      <View style={styles.genreBadge}>
        <Text style={styles.genreText}>{book.genre}</Text>
      </View>

      <View style={styles.cardContent}>
        {/* Book Cover */}
        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            }}
            style={styles.bookImage}
            resizeMode="cover"
          />
        </View>

        {/* Book Information */}
        <View style={styles.infoContainer}>
          {/* Title */}
          <Text style={styles.title} numberOfLines={2}>
            {book.title}
          </Text>

          {/* Author */}
          <Text style={styles.author}>Tác giả: {book.author}</Text>

          {/* Publisher */}
          <Text style={styles.publisher}>NXB: {book.publisher}</Text>

          {/* Description */}
          <Text style={styles.description} numberOfLines={3}>
            {truncateDescription(book.description)}
          </Text>

          {/* Action Button */}
          <TouchableOpacity style={styles.detailButton} activeOpacity={0.8}>
            <Text style={styles.detailButtonText}>Xem chi tiết</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginVertical: 8,
    marginHorizontal: 16,
    overflow: 'hidden',
  },
  genreBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    zIndex: 1,
  },
  genreText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageContainer: {
    width: 120,
    height: 180,
    backgroundColor: '#f3f4f6',
  },
  bookImage: {
    width: '100%',
    height: '100%',
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
  },
  infoContainer: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
    lineHeight: 24,
  },
  author: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
    fontWeight: '500',
  },
  publisher: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
  },
  description: {
    fontSize: 13,
    color: '#4b5563',
    lineHeight: 18,
    marginBottom: 16,
  },
  footerInfo: {
    marginBottom: 16,
  },
  publishDate: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 4,
  },
  isbn: {
    fontSize: 12,
    color: '#9ca3af',
    fontFamily: 'monospace',
  },
  detailButton: {
    backgroundColor: '#FFD8BF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#FFD8BF',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  detailButtonText: {
    color: '#FA541C',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default BookItem;

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Keyboard, Platform, SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text, TextInput, TouchableOpacity,
  useWindowDimensions,
  View
} from 'react-native';
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useDispatch, useSelector } from 'react-redux';
// Nhớ import action logout
import { logout, searchBooksRequest } from '../redux/actions';

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

// --- DỮ LIỆU TRENDING ---
const TRENDING_TAGS = [
  { id: '1', name: 'Tiểu thuyết', query: 'subject:fiction' },
  { id: '2', name: 'Kinh tế', query: 'subject:business' },
  { id: '3', name: 'Tâm lý', query: 'psychology' },
  { id: '4', name: 'Manga', query: 'manga' },
  { id: '5', name: 'Khoa học', query: 'science' },
  { id: '6', name: 'Công nghệ', query: 'technology' },
];

// --- COMPONENT HEADER (Đã cập nhật logic User) ---
const SearchHeader = ({ query, setQuery, handleSearch }) => {
  const user = useSelector(state => state.user); // Lấy User từ Redux
  const dispatch = useDispatch();

  // Xử lý: Bấm avatar -> Logout hoặc Login
  const handleProfilePress = () => {
    if (user) {
      dispatch(logout()); // Đã login thì logout
    } else {
      router.push('/group-list'); // Chưa login thì sang trang chọn tài khoản
    }
  };

  return (
    <View>
      {/* HEADER TITLE & AVATAR */}
      <View style={styles.headerRow}>
        <View>
            {user ? (
                // ĐÃ ĐĂNG NHẬP: Hiện lời chào + Tên
                <View>
                    <Text style={styles.greetingText}>Xin chào,</Text>
                    <Text style={styles.appTitleUser}>{user.name}</Text>
                </View>
            ) : (
                // CHƯA ĐĂNG NHẬP: Hiện Logo BOOKs
                <Text style={styles.appTitle}>BOOK<Text style={styles.appTitleHighlight}>s</Text></Text>
            )}
        </View>

        <TouchableOpacity style={styles.profileBtn} onPress={handleProfilePress}>
            {user ? (
                 // Avatar màu theo User
                 <View style={[styles.avatarCircle, { backgroundColor: user.color || '#6366F1' }]}>
                    <Text style={styles.avatarLetter}>{user.name.charAt(0)}</Text>
                 </View>
            ) : (
                // Icon mặc định
                <Ionicons name="person-circle-outline" size={36} color="#CBD5E1" />
            )}
        </TouchableOpacity>
      </View>

      {/* SEARCH BAR */}
      <View style={styles.searchSection}>
        <Ionicons name="search" size={20} color="#94A3B8" style={styles.searchIcon} />
        <TextInput
          style={styles.input}
          placeholder="Tìm tên sách, tác giả..."
          placeholderTextColor="#64748B"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={() => handleSearch()}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.button} onPress={() => handleSearch()} activeOpacity={0.8}>
          <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* TRENDING */}
      <View style={styles.trendingSection}>
        <Text style={styles.sectionTitle}>🔥 Tìm kiếm nhiều</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tagsContainer}>
          {TRENDING_TAGS.map((tag) => (
            <TouchableOpacity 
              key={tag.id} 
              style={styles.tagBadge}
              onPress={() => {
                setQuery(tag.query);
                handleSearch(tag.query);
              }}
            >
              <Text style={styles.tagText}>{tag.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* TITLE DANH SÁCH */}
      <Text style={[styles.sectionTitle, { marginTop: 20, marginBottom: 10 }]}>
        {query && query !== 'subject:fiction' ? `Kết quả cho "${query}"` : '🏆 Top sách hay'}
      </Text>
    </View>
  );
};

// --- BOOK ITEM (Giữ nguyên) ---
const BookItem = ({ book, gridMode, index }) => {
  const info = book.volumeInfo;
  const title = info.title || 'Không tiêu đề';
  const authors = info.authors ? info.authors.join(', ') : 'Chưa rõ tác giả';
  
  const thumbnail = info.imageLinks?.thumbnail
    ? { uri: info.imageLinks.thumbnail.replace('http:', 'https:') }
    : { uri: 'https://via.placeholder.com/150/1E293B/64748B?text=No+Image' };

  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handlePressIn = () => { scale.value = withSpring(0.96); };
  const handlePressOut = () => { scale.value = withSpring(1); };

  const handlePress = () => {
    router.push({
      pathname: '/book-detail',
      params: { data: JSON.stringify(book) }
    });
  };

  return (
    <AnimatedTouchableOpacity 
      style={[styles.itemContainer, gridMode && styles.itemContainerGrid, animatedStyle]}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={1}
      entering={FadeInDown.delay(index * 80).springify()}
    >
      <View style={[styles.imageWrapper, gridMode && styles.imageWrapperGrid]}>
        <Animated.Image 
          source={thumbnail} 
          style={[styles.image, gridMode && styles.imageGrid]} 
          resizeMode="cover"
          sharedTransitionTag={`book-cover-${book.id}`}
        />
      </View>
      
      <View style={[styles.info, gridMode && styles.infoGrid]}>
        <Text style={[styles.title, gridMode && styles.titleGrid]} numberOfLines={2}>{title}</Text>
        <Text style={styles.author} numberOfLines={1}>{authors}</Text>
      </View>
    </AnimatedTouchableOpacity>
  );
};

// --- MAIN SCREEN ---
export default function Index() {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();
  const { width } = useWindowDimensions();
  
  const { books, loading, error } = useSelector((state) => state);

  const isWebLayout = width > 700;
  const numColumns = isWebLayout ? Math.floor(width / 220) : 1;

  useEffect(() => {
    dispatch(searchBooksRequest('subject:fiction'));
  }, []);

  const handleSearch = (searchTerm) => {
    const text = searchTerm || query;
    if (text.trim()) {
      if (Platform.OS !== 'web') Keyboard.dismiss();
      dispatch(searchBooksRequest(text));
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />
      <View style={[styles.container, isWebLayout && styles.containerWeb]}>
        
        {error && (
          <View style={styles.centerContainer}>
            <Ionicons name="alert-circle-outline" size={48} color="#EF4444" />
            <Text style={styles.errorText}>Lỗi: {error}</Text>
          </View>
        )}

        <FlatList
          key={numColumns}
          data={books}
          numColumns={numColumns}
          columnWrapperStyle={isWebLayout ? styles.columnWrapper : null}
          keyExtractor={(item) => item.id ? item.id : Math.random().toString()}
          
          ListHeaderComponent={
            <SearchHeader 
              query={query} 
              setQuery={setQuery} 
              handleSearch={handleSearch} 
            />
          }
          
          renderItem={({ item, index }) => <BookItem book={item} gridMode={isWebLayout} index={index} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            loading ? (
              <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#818CF8" />
                <Text style={styles.loadingText}>Đang tải thư viện...</Text>
              </View>
            ) : (
              <View style={styles.emptyContainer}>
                <Ionicons name="book-outline" size={60} color="#334155" />
                <Text style={styles.emptyText}>Không tìm thấy sách nào.</Text>
              </View>
            )
          }
        />
      </View>
    </SafeAreaView>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0F172A' }, 
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 10 },
  containerWeb: { maxWidth: 1200, alignSelf: 'center', width: '100%' },

  // Header & User Styles
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15, marginTop: 10 },
  appTitle: { fontSize: 32, fontWeight: '900', color: '#FFFFFF', letterSpacing: 1 },
  appTitleHighlight: { color: '#818CF8', fontSize: 32 }, 
  
  // Style mới cho User
  greetingText: { color: '#94A3B8', fontSize: 14, fontWeight: '600', marginBottom: 2 },
  appTitleUser: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF' },
  avatarCircle: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  avatarLetter: { color: '#FFF', fontWeight: 'bold', fontSize: 18 },
  profileBtn: { padding: 5 },

  // Search Bar
  searchSection: {
    flexDirection: 'row', marginBottom: 20, alignItems: 'center',
    borderRadius: 14, backgroundColor: '#1E293B', padding: 6, paddingLeft: 15,
    borderWidth: 1, borderColor: '#334155',
  },
  searchIcon: { marginRight: 10 },
  input: { flex: 1, height: 40, fontSize: 16, color: '#F1F5F9', outlineStyle: 'none' },
  button: { width: 40, height: 40, backgroundColor: '#4F46E5', borderRadius: 10, justifyContent: 'center', alignItems: 'center' },

  // Trending
  trendingSection: { marginBottom: 10 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#F8FAFC', marginBottom: 12 },
  tagsContainer: { paddingRight: 20, gap: 10 },
  tagBadge: {
    backgroundColor: '#334155', paddingVertical: 8, paddingHorizontal: 16,
    borderRadius: 20, marginRight: 10, borderWidth: 1, borderColor: '#475569'
  },
  tagText: { color: '#E2E8F0', fontWeight: '600', fontSize: 13 },

  // List Layout
  listContent: { paddingBottom: 40 },
  columnWrapper: { gap: 20 },

  // Item List (Phone)
  itemContainer: {
    flexDirection: 'row', backgroundColor: '#1E293B', borderRadius: 16, padding: 12, marginBottom: 16,
    alignItems: 'center', borderWidth: 1, borderColor: '#334155'
  },
  imageWrapper: { 
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 6,
    backgroundColor: '#0F172A', borderRadius: 8
  },
  image: { width: 80, height: 120, borderRadius: 8 },
  info: { flex: 1, marginLeft: 16, justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: '700', color: '#F8FAFC', marginBottom: 6, lineHeight: 22 },
  author: { fontSize: 13, color: '#94A3B8', fontWeight: '500' },

  // Item Grid (Web)
  itemContainerGrid: {
    flex: 1, flexDirection: 'column', padding: 16, borderRadius: 16,
    backgroundColor: '#1E293B', alignItems: 'flex-start',
    maxWidth: Platform.OS === 'web' ? 'calc(100% / 1 - 20px)' : '100%',
    borderWidth: 1, borderColor: '#334155', marginBottom: 20
  },
  imageWrapperGrid: { alignSelf: 'center', marginBottom: 16 },
  imageGrid: { width: 140, height: 210, borderRadius: 10 },
  infoGrid: { marginLeft: 0, alignItems: 'center', width: '100%' },
  titleGrid: { textAlign: 'center', fontSize: 16, marginTop: 8, color: '#F8FAFC' },

  // States
  centerContainer: { paddingVertical: 40, alignItems: 'center' },
  loadingText: { marginTop: 15, color: '#818CF8', fontSize: 14 },
  errorText: { color: '#F87171', marginTop: 10 },
  emptyContainer: { alignItems: 'center', marginTop: 40 },
  emptyText: { marginTop: 15, color: '#64748B' },
});
import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Linking, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';

export default function BookDetail() {
  const params = useLocalSearchParams();
  const { width } = useWindowDimensions();
  const book = params.data ? JSON.parse(params.data) : null;

  const isWebLayout = width > 768;

  if (!book) return null;

  const info = book.volumeInfo;
  
  const imageUrl = info.imageLinks?.extraLarge || info.imageLinks?.large || info.imageLinks?.medium || info.imageLinks?.thumbnail;
  const imageUri = imageUrl
    ? { uri: imageUrl.replace('http:', 'https:') }
    : { uri: 'https://via.placeholder.com/300x450/1E293B/64748B?text=No+Cover' };
  
  const previewLink = info.previewLink;
  const infoLink = info.infoLink;

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{ 
          title: isWebLayout ? 'Chi tiết sách' : '', 
          headerStyle: { backgroundColor: '#0F172A' }, // Header màu tối trùng nền
          headerShadowVisible: false,
          headerTintColor: '#818CF8', // Nút back màu tím sáng
          headerTitleStyle: { color: '#F8FAFC' } // Tiêu đề màu trắng
        }} 
      />

      <ScrollView contentContainerStyle={[styles.scrollContent, isWebLayout && styles.scrollContentWeb]}>
        <View style={[styles.contentWrapper, isWebLayout && styles.contentWrapperWeb]}>
          
          {/* CỘT 1: ẢNH BÌA */}
          <View style={[styles.imageSection, isWebLayout && styles.imageSectionWeb]}>
            <View style={[styles.imageContainer, isWebLayout && styles.imageContainerWeb]}>
              <Animated.Image 
                source={imageUri} 
                style={[styles.coverImage, isWebLayout && styles.coverImageWeb]} 
                resizeMode="contain" 
                sharedTransitionTag={`book-cover-${book.id}`}
                nativeID={Platform.OS === 'web' ? 'bookCoverImage' : undefined}
              />
            </View>
            {Platform.OS === 'web' && (
               <style type="text/css">{`#bookCoverImage { filter: drop-shadow(0 10px 20px rgba(0,0,0,0.5)); }`}</style>
            )}
          </View>

          {/* CỘT 2: THÔNG TIN */}
          <View style={[styles.infoSectionWrapper, isWebLayout && styles.infoSectionWrapperWeb]}>
            <Animated.View 
              style={styles.infoCard}
              entering={FadeInUp.delay(200).springify()}
            >
              <Text style={[styles.bookTitle, isWebLayout && styles.bookTitleWeb]}>{info.title}</Text>
              <Text style={[styles.bookAuthor, isWebLayout && styles.bookAuthorWeb]}>
                {info.authors?.join(', ') || 'Tác giả ẩn danh'}
              </Text>

              <View style={styles.divider} />
              
              {/* Thông tin dạng lưới */}
              <View style={styles.detailsGrid}>
                <DetailItem icon="business" label="Nhà xuất bản" value={info.publisher} />
                <DetailItem icon="calendar" label="Năm xuất bản" value={info.publishedDate?.substring(0,4)} />
                <DetailItem icon="document-text" label="Số trang" value={info.pageCount} />
                <DetailItem icon="globe" label="Ngôn ngữ" value={info.language?.toUpperCase()} />
              </View>

              {isWebLayout && (
                <View style={styles.webActionButtons}>
                   <ActionButtons previewLink={previewLink} infoLink={infoLink} />
                </View>
              )}
            </Animated.View>

            {info.description && (
              <Animated.View 
                style={styles.descriptionCard}
                entering={FadeInUp.delay(400).springify()}
              >
                <Text style={styles.sectionHeader}>Giới thiệu nội dung</Text>
                <Text style={styles.description}>{info.description}</Text>
              </Animated.View>
            )}
          </View>
        </View>
      </ScrollView>

      {!isWebLayout && (
        <View style={styles.footer}>
          <ActionButtons previewLink={previewLink} infoLink={infoLink} />
        </View>
      )}
    </View>
  );
}

const DetailItem = ({ icon, label, value }) => (
  <View style={styles.detailItem}>
    <View style={styles.iconBox}>
      <Ionicons name={icon} size={18} color="#818CF8" />
    </View>
    <View>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value || '-'}</Text>
    </View>
  </View>
);

const ActionButtons = ({ previewLink, infoLink }) => (
  <>
    {previewLink && (
      <TouchableOpacity style={[styles.actionButton, styles.primaryButton]} onPress={() => Linking.openURL(previewLink)}>
        <Text style={styles.buttonText}>Đọc thử</Text>
        <Ionicons name="arrow-forward" size={18} color="#FFF" style={{marginLeft: 5}} />
      </TouchableOpacity>
    )}
    {infoLink && (
      <TouchableOpacity style={[styles.actionButton, styles.secondaryButton, previewLink && {marginLeft: 15}]} onPress={() => Linking.openURL(infoLink)}>
        <Text style={[styles.buttonText, styles.secondaryButtonText]}>Thông tin thêm</Text>
      </TouchableOpacity>
    )}
  </>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' }, // Nền tối (Slate 900)
  
  scrollContent: { paddingBottom: 100 },
  scrollContentWeb: { paddingBottom: 60, alignItems: 'center' },
  
  contentWrapper: { flexDirection: 'column' },
  contentWrapperWeb: { 
    flexDirection: 'row', maxWidth: 1000, width: '100%', marginTop: 40, paddingHorizontal: 40, 
    alignItems: 'flex-start'
  },

  // Image
  imageSection: { alignItems: 'center', paddingVertical: 20, zIndex: 10 },
  imageSectionWeb: { width: '35%', paddingRight: 40, paddingVertical: 0 },
  
  imageContainer: { 
    shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 10,
    borderRadius: 16, backgroundColor: '#1E293B'
  },
  imageContainerWeb: { width: '100%' },
  
  coverImage: { width: 180, height: 270, borderRadius: 16 },
  coverImageWeb: { width: '100%', height: 450, borderRadius: 16 },
  
  // Info
  infoSectionWrapper: { flex: 1 },
  infoSectionWrapperWeb: { paddingLeft: 0 },

  infoCard: { marginBottom: 20 },
  
  bookTitle: { fontSize: 24, fontWeight: '800', color: '#F8FAFC', marginBottom: 8, textAlign: 'center' },
  bookTitleWeb: { textAlign: 'left', fontSize: 36, lineHeight: 44 },
  
  bookAuthor: { fontSize: 16, color: '#818CF8', fontWeight: '600', textAlign: 'center', marginBottom: 16 },
  bookAuthorWeb: { textAlign: 'left', fontSize: 18, marginBottom: 24 },
  
  divider: { height: 1, backgroundColor: '#334155', marginBottom: 20 },

  detailsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 20 },
  detailItem: { width: '48%', flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  iconBox: { 
    width: 36, height: 36, borderRadius: 10, backgroundColor: '#1E293B', 
    justifyContent: 'center', alignItems: 'center', marginRight: 12, borderWidth: 1, borderColor: '#334155' 
  },
  detailLabel: { fontSize: 12, color: '#94A3B8', textTransform: 'uppercase', marginBottom: 2 },
  detailValue: { fontSize: 14, color: '#F1F5F9', fontWeight: '600' },

  // Description
  descriptionCard: { 
    padding: 20, backgroundColor: '#1E293B', borderRadius: 16, // Nền card tối
    borderWidth: 1, borderColor: '#334155'
  },
  sectionHeader: { fontSize: 18, fontWeight: '700', color: '#F8FAFC', marginBottom: 10 },
  description: { fontSize: 15, lineHeight: 26, color: '#CBD5E1', textAlign: 'justify' },

  // Buttons
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', padding: 20, paddingBottom: 30,
    backgroundColor: '#0F172A', borderTopWidth: 1, borderColor: '#334155', elevation: 10, gap: 10
  },
  webActionButtons: { flexDirection: 'row', marginTop: 10, gap: 15 },
  actionButton: {
    flex: 1, height: 52, borderRadius: 12, justifyContent: 'center', alignItems: 'center', flexDirection: 'row'
  },
  primaryButton: { backgroundColor: '#6366F1', shadowColor: '#6366F1', shadowOffset: {width: 0, height: 4}, shadowOpacity: 0.3, shadowRadius: 8 },
  secondaryButton: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#475569' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  secondaryButtonText: { color: '#94A3B8' },
});
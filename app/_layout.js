import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import store from '../redux/store';

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack screenOptions={{ headerShown: false }}> 
        {/* Màn hình chính */}
        <Stack.Screen 
          name="index" 
          options={{ 
            headerShown: false 
          }} 
        />
        
        {/* Màn hình chi tiết - Giữ header để có nút Back, nhưng style lại cho đẹp */}
        <Stack.Screen 
          name="book-detail"
          options={{
            title: 'Chi tiết sách',
            headerBackTitle: ' ', // Bỏ chữ 'Back', chỉ để mũi tên
            headerTintColor: '#0F172A', // Màu mũi tên tối
            headerTitleStyle: { fontWeight: '600', color: '#0F172A' },
            headerStyle: { backgroundColor: '#FFFFFF' },
            headerShadowVisible: false, // Bỏ bóng kẻ ngang
          }}
        />
      </Stack>
    </Provider>
  );
}
import { Ionicons } from '@expo/vector-icons';
import { Stack, router } from 'expo-router';
import { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { addAccount } from '../redux/actions';

export default function Register() {
  const dispatch = useDispatch();
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = () => {
    // 1. Kiểm tra dữ liệu đầu vào
    if (!fullName.trim() || !password.trim()) {
      Alert.alert("Thiếu thông tin", "Vui lòng nhập tên và mật khẩu.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Lỗi", "Mật khẩu xác nhận không khớp.");
      return;
    }

    // 2. Tạo User mới KÈM MẬT KHẨU
    const newUser = {
      id: Date.now().toString(),
      name: fullName,
      role: 'New Member',
      color: getRandomColor(),
      password: password // <--- Lưu mật khẩu thật
    };

    // 3. Gửi vào Redux
    dispatch(addAccount(newUser));

    Alert.alert("Thành công", "Tài khoản đã tạo xong. Hãy đăng nhập nhé!", [
      { text: "OK", onPress: () => router.back() }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        
        <Text style={styles.title}>Tạo tài khoản</Text>
        <Text style={styles.subtitle}>Điền thông tin bên dưới</Text>

        <View style={styles.form}>
            <TextInput 
              style={styles.input} 
              placeholder="Họ và tên hiển thị" 
              placeholderTextColor="#64748B"
              value={fullName}
              onChangeText={setFullName}
            />
            <TextInput 
                style={styles.input} 
                placeholder="Mật khẩu" 
                placeholderTextColor="#64748B" 
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />
            <TextInput 
                style={styles.input} 
                placeholder="Xác nhận mật khẩu" 
                placeholderTextColor="#64748B" 
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
            />
            
            <TouchableOpacity style={styles.registerBtn} onPress={handleRegister}>
                <Text style={styles.registerText}>Hoàn tất đăng ký</Text>
            </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const getRandomColor = () => {
  const colors = ['#EF4444', '#EC4899', '#8B5CF6', '#3B82F6', '#14B8A6', '#F97316'];
  return colors[Math.floor(Math.random() * colors.length)];
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  content: { flexGrow: 1, padding: 24, justifyContent: 'center' },
  backButton: { position: 'absolute', top: 40, left: 20, width: 40, height: 40, backgroundColor: '#1E293B', borderRadius: 20, justifyContent: 'center', alignItems: 'center', zIndex: 10 },
  title: { fontSize: 32, fontWeight: '900', color: '#FFF', marginBottom: 8, marginTop: 60 },
  subtitle: { fontSize: 16, color: '#94A3B8', marginBottom: 40 },
  form: { gap: 16 },
  input: { height: 56, backgroundColor: '#1E293B', borderRadius: 12, paddingHorizontal: 16, color: '#FFF', fontSize: 16, borderWidth: 1, borderColor: '#334155' },
  registerBtn: { height: 56, backgroundColor: '#10B981', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  registerText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' }
});
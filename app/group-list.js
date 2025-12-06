import { Ionicons } from '@expo/vector-icons';
import { Stack, router } from 'expo-router';
import { useState } from 'react';
import { Alert, FlatList, KeyboardAvoidingView, Modal, Platform, SafeAreaView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// Import useSelector để lấy dữ liệu từ Redux
import { useDispatch, useSelector } from 'react-redux';
import { loginSuccess } from '../redux/actions';

export default function LoginScreen() {
  const dispatch = useDispatch();
  // LẤY DANH SÁCH TÀI KHOẢN TỪ REDUX (Tự động cập nhật khi có người đăng ký mới)
  const accounts = useSelector(state => state.accounts);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [password, setPassword] = useState('');

  const handleSelectUser = (user) => {
    setSelectedUser(user);
    setPassword('');
    setModalVisible(true);
  };

  // Tìm hàm submitLogin và sửa lại:
  const submitLogin = () => {
    // SO SÁNH VỚI MẬT KHẨU CỦA USER ĐƯỢC CHỌN (Không fix cứng 123456 nữa)
    if (password === selectedUser.password) {
      dispatch(loginSuccess(selectedUser));
      setModalVisible(false);
      router.back();
    } else {
      Alert.alert("Sai mật khẩu", "Vui lòng kiểm tra lại.");
    }
  };

  const renderAccountItem = ({ item }) => (
    <TouchableOpacity style={styles.accountCard} activeOpacity={0.7} onPress={() => handleSelectUser(item)}>
      <View style={[styles.avatarContainer, { backgroundColor: item.color }]}>
        <Text style={styles.avatarText}>{getInitials(item.name)}</Text>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.nameText}>{item.name}</Text>
        <Text style={styles.roleText}>{item.role}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#64748B" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />

      <View style={styles.content}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
           <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>

        <View style={styles.headerSection}>
          <View style={styles.logoCircle}><Ionicons name="book" size={40} color="#FFF" /></View>
          <Text style={styles.title}>DANH SÁCH NHÓM</Text>
          <Text style={styles.subtitle}>Chọn tài khoản nhóm để tiếp tục</Text>
        </View>

        <View style={styles.listContainer}>
          <Text style={styles.sectionLabel}>TÀI KHOẢN CÓ SẴN ({accounts.length})</Text>
          <FlatList 
            data={accounts} // Dùng dữ liệu từ Redux
            keyExtractor={(item) => item.id} 
            renderItem={renderAccountItem} 
            contentContainerStyle={styles.listContent} 
          />
        </View>

        {/* ĐÃ XÓA NÚT "ĐĂNG NHẬP KHÁC", CHỈ GIỮ ĐĂNG KÝ */}
        <View style={styles.footerActions}>
            <View style={{flexDirection: 'row', marginTop: 15}}>
                <Text style={{color: '#94A3B8'}}>Thành viên mới? </Text>
                <TouchableOpacity onPress={() => router.push('/register')}>
                    <Text style={{color: '#818CF8', fontWeight: 'bold'}}>Đăng ký ngay</Text>
                </TouchableOpacity>
            </View>
        </View>

        {/* MODAL PASSWORD GIỮ NGUYÊN */}
        <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
            <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <Text style={styles.modalTitle}>Xin chào {selectedUser?.name}</Text>
                    <Text style={styles.modalSubtitle}>Vui lòng nhập mật khẩu</Text>
                    <TextInput 
                        style={styles.passwordInput} 
                        placeholder="Mật khẩu" 
                        placeholderTextColor="#64748B"
                        secureTextEntry
                        autoFocus
                        value={password}
                        onChangeText={setPassword}
                    />
                    <View style={styles.modalButtons}>
                        <TouchableOpacity style={[styles.modalBtn, styles.cancelBtn]} onPress={() => setModalVisible(false)}>
                            <Text style={styles.cancelText}>Hủy</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.modalBtn, styles.confirmBtn]} onPress={submitLogin}>
                            <Text style={styles.confirmText}>Đăng nhập</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const getInitials = (name) => name ? name.split(' ').pop().charAt(0).toUpperCase() : '';

const styles = StyleSheet.create({
  // ... Styles cũ giữ nguyên
  container: { flex: 1, backgroundColor: '#0F172A' , paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 0},
  content: { flex: 1, padding: 24, justifyContent: 'center' },
  backButton: { position: 'absolute', top: 20, left: 20, zIndex: 10, width: 40, height: 40, backgroundColor: '#1E293B', borderRadius: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#334155' },
  headerSection: { alignItems: 'center', marginBottom: 30 },
  logoCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#4F46E5', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 32, fontWeight: '900', color: '#F8FAFC', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#94A3B8' },
  listContainer: { flex: 1, width: '100%' }, // Flex 1 để danh sách tự giãn nếu dài
  sectionLabel: { color: '#64748B', fontSize: 12, fontWeight: '700', marginBottom: 15, letterSpacing: 1 },
  listContent: { gap: 12, paddingBottom: 20 },
  accountCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E293B', padding: 14, borderRadius: 16, borderWidth: 1, borderColor: '#334155' },
  avatarContainer: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  avatarText: { color: '#FFF', fontSize: 18, fontWeight: '700' },
  infoContainer: { flex: 1 },
  nameText: { fontSize: 16, fontWeight: '600', color: '#F8FAFC' },
  roleText: { fontSize: 12, color: '#94A3B8' },
  footerActions: { alignItems: 'center', paddingVertical: 20 },
  
  // Modal Styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#1E293B', padding: 24, borderTopLeftRadius: 24, borderTopRightRadius: 24, borderWidth: 1, borderColor: '#334155' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFF', marginBottom: 8 },
  modalSubtitle: { color: '#94A3B8', marginBottom: 20 },
  passwordInput: { backgroundColor: '#0F172A', height: 50, borderRadius: 12, paddingHorizontal: 15, color: '#FFF', fontSize: 16, borderWidth: 1, borderColor: '#334155', marginBottom: 20 },
  modalButtons: { flexDirection: 'row', gap: 15 },
  modalBtn: { flex: 1, height: 50, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  cancelBtn: { backgroundColor: '#334155' },
  confirmBtn: { backgroundColor: '#4F46E5' },
  cancelText: { color: '#FFF', fontWeight: '600' },
  confirmText: { color: '#FFF', fontWeight: 'bold' },
});
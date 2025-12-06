import {
  ADD_ACCOUNT,
  LOGIN_SUCCESS,
  LOGOUT,
  SEARCH_BOOKS_FAILURE,
  SEARCH_BOOKS_REQUEST,
  SEARCH_BOOKS_SUCCESS
} from './actions';

// Danh sách tài khoản mặc định (Thêm trường password)
const initialAccounts = [
  { id: '1', name: 'Nguyễn Anh Tú', role: 'Admin', color: '#6366F1', password: '123' },      // Tím
  { id: '2', name: 'Tô Nhật Phát', role: 'Member', color: '#10B981', password: '123' },      // Xanh lá
  { id: '3', name: 'Lê Đình Bảo Phúc', role: 'Member', color: '#F59E0B', password: '123' },  // Vàng
];

const initialState = {
  books: [],       // Danh sách sách
  loading: false,  // Trạng thái tải
  error: null,     // Lỗi
  user: null,      // User đang đăng nhập
  accounts: initialAccounts, // Danh sách tài khoản
};

const bookReducer = (state = initialState, action) => {
  switch (action.type) {
    // --- XỬ LÝ SÁCH ---
    case SEARCH_BOOKS_REQUEST:
      return { ...state, loading: true, error: null, books: [] };
    case SEARCH_BOOKS_SUCCESS:
      return { ...state, loading: false, books: action.payload };
    case SEARCH_BOOKS_FAILURE:
      return { ...state, loading: false, error: action.payload };

    // --- XỬ LÝ USER ---
    case LOGIN_SUCCESS:
      return { ...state, user: action.payload };
    case LOGOUT:
      return { ...state, user: null };

    // --- XỬ LÝ THÊM TÀI KHOẢN ---
    case ADD_ACCOUNT:
      return { 
        ...state, 
        accounts: [...state.accounts, action.payload] 
      };

    default:
      return state;
  }
};

export default bookReducer;
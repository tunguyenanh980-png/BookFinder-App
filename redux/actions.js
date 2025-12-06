// --- SÁCH (Cũ) ---
export const SEARCH_BOOKS_REQUEST = 'SEARCH_BOOKS_REQUEST';
export const SEARCH_BOOKS_SUCCESS = 'SEARCH_BOOKS_SUCCESS';
export const SEARCH_BOOKS_FAILURE = 'SEARCH_BOOKS_FAILURE';
export const ADD_ACCOUNT = 'ADD_ACCOUNT';
export const searchBooksRequest = (query) => ({ type: SEARCH_BOOKS_REQUEST, payload: query });
export const searchBooksSuccess = (books) => ({ type: SEARCH_BOOKS_SUCCESS, payload: books });
export const searchBooksFailure = (error) => ({ type: SEARCH_BOOKS_FAILURE, payload: error });

// --- USER (Mới thêm) ---
export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGOUT = 'LOGOUT';

export const loginSuccess = (user) => ({ 
  type: LOGIN_SUCCESS, 
  payload: user // user = { name, email, ... }
});

export const logout = () => ({ 
  type: LOGOUT 
});

export const addAccount = (account) => ({
  type: ADD_ACCOUNT,
  payload: account // account = { id, name, role, color }
});
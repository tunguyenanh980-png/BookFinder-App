import axios from 'axios';

const API_URL = 'https://www.googleapis.com/books/v1/volumes';

export const searchBooksApi = async (query) => {
  try {
    // Gọi API Google Books
    const response = await axios.get(`${API_URL}?q=${encodeURIComponent(query)}&maxResults=20`);
    return response.data.items || []; // Trả về mảng sách hoặc mảng rỗng
  } catch (error) {
    throw error;
  }
};
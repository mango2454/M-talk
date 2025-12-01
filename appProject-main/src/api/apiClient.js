import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'http://10.0.2.2:3000/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청 인터셉터 - 모든 요청에 토큰 자동 추가
apiClient.interceptors.request.use(
  async config => {
    try {
      // AsyncStorage에서 토큰 가져오기
      const token = await AsyncStorage.getItem('accessToken');

      if (token) {
        // Authorization 헤더에 토큰 추가
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    } catch (error) {
      console.error('토큰 로드 실패:', error);
      return config;
    }
  },
  error => {
    return Promise.reject(error);
  },
);

// 응답 인터셉터 - 401 에러 처리
apiClient.interceptors.response.use(
  response => {
    return response;
  },
  async error => {
    if (error.response?.status === 401) {
      console.log('인증 실패: 로그인이 필요합니다.');
    }
    return Promise.reject(error);
  },
);

export default apiClient;

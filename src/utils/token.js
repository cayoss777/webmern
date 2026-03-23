// utils/token.js
import { jwtDecode } from 'jwt-decode';

export const hasExpiredToken = (token) => {
  if (!token) return true;
  
  try {
    const decoded = jwtDecode(token);
    const currentTime = Date.now() / 1000;
    return decoded.exp < currentTime;
  } catch (error) {
    console.error('Error al decodificar token:', error);
    return true;
  }
};
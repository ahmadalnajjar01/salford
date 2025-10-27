import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'http://localhost:5000/api/auth';

export const signUp = async (email, password, displayName) => {
  console.log('Attempting signup to:', `${API_BASE_URL}/signup`);
  const response = await fetch(`${API_BASE_URL}/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, displayName }),
  });

  if (!response.ok) {
    const err = await response.json();
    console.log('Server response error:', err);
    throw new Error(err.error || 'Signup failed');
  }

  const data = await response.json();
  console.log('Signup response:', data);

  // Store the token and user data in AsyncStorage
  await AsyncStorage.setItem('token', data.token);
  await AsyncStorage.setItem('user', JSON.stringify({
    email: email,
    displayName: displayName,
    uid: data.uid
  }));

  return { user: { email, displayName }, idToken: data.token };
};

export const logIn = async (email, password) => {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || 'Login failed');
  }

  const data = await response.json();
  console.log('Login response data:', data);

  // Store the token and user data in AsyncStorage
  await AsyncStorage.setItem('token', data.token);
  await AsyncStorage.setItem('user', JSON.stringify({
    email: email,
    uid: data.uid
  }));

  return { user: { email }, idToken: data.token };
};

// Get stored token
export const getStoredToken = async () => {
  return await AsyncStorage.getItem('token');
};

// Get stored user data
export const getStoredUser = async () => {
  const userString = await AsyncStorage.getItem('user');
  return userString ? JSON.parse(userString) : null;
};

// Clear all stored data (logout)
export const clearStoredData = async () => {
  await AsyncStorage.multiRemove(['token', 'user']);
  console.log('All stored data cleared');
};

// 🔥 NEW: Check if user is authenticated
export const isAuthenticated = async () => {
  const token = await getStoredToken();
  const user = await getStoredUser();
  return !!(token && user);
};

// 🔥 NEW: Get both token and user
export const getAuthData = async () => {
  const token = await getStoredToken();
  const user = await getStoredUser();
  return { token, user };
};
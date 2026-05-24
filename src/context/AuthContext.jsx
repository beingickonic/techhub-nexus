import { createContext, useReducer, useEffect } from 'react';
import users from '@/data/users.json';

export const AuthContext = createContext(null);

const AUTH_ACTIONS = {
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
  REGISTER: 'REGISTER',
  UPDATE_PROFILE: 'UPDATE_PROFILE',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
};

function authReducer(state, action) {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };
    case AUTH_ACTIONS.LOGOUT:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      };
    case AUTH_ACTIONS.REGISTER:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };
    case AUTH_ACTIONS.UPDATE_PROFILE:
      return {
        ...state,
        user: { ...state.user, ...action.payload },
      };
    case AUTH_ACTIONS.SET_LOADING:
      return { ...state, isLoading: action.payload };
    case AUTH_ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, isLoading: false };
    case AUTH_ACTIONS.CLEAR_ERROR:
      return { ...state, error: null };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Check localStorage for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('nexus_user');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        dispatch({ type: AUTH_ACTIONS.LOGIN, payload: user });
      } catch {
        localStorage.removeItem('nexus_user');
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
      }
    } else {
      dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
    }
  }, []);

  const login = async (email, password) => {
    dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });
    dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Mock authentication against local users data
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      const userData = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        phone: user.phone,
        address: user.address,
        joinedDate: user.joinedDate,
      };
      localStorage.setItem('nexus_user', JSON.stringify(userData));
      dispatch({ type: AUTH_ACTIONS.LOGIN, payload: userData });
      return { success: true, user: userData };
    } else {
      dispatch({
        type: AUTH_ACTIONS.SET_ERROR,
        payload: 'Invalid email or password',
      });
      return { success: false, error: 'Invalid email or password' };
    }
  };

  const register = async (userData) => {
    dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });
    dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Check if email already exists
    const existing = users.find((u) => u.email === userData.email);
    if (existing) {
      dispatch({
        type: AUTH_ACTIONS.SET_ERROR,
        payload: 'An account with this email already exists',
      });
      return {
        success: false,
        error: 'An account with this email already exists',
      };
    }

    const newUser = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      role: 'customer',
      avatar: null,
      phone: '',
      address: null,
      joinedDate: new Date().toISOString().split('T')[0],
    };

    localStorage.setItem('nexus_user', JSON.stringify(newUser));
    dispatch({ type: AUTH_ACTIONS.REGISTER, payload: newUser });
    return { success: true, user: newUser };
  };

  const logout = () => {
    localStorage.removeItem('nexus_user');
    dispatch({ type: AUTH_ACTIONS.LOGOUT });
  };

  const updateProfile = (data) => {
    const updatedUser = { ...state.user, ...data };
    localStorage.setItem('nexus_user', JSON.stringify(updatedUser));
    dispatch({ type: AUTH_ACTIONS.UPDATE_PROFILE, payload: data });
  };

  const clearError = () => {
    dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });
  };

  const value = {
    ...state,
    login,
    register,
    logout,
    updateProfile,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

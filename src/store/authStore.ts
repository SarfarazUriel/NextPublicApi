//**********************************
// Page        : Zustand - authStore
// Creator     : Choi Sung il
//**********************************

import { create } from 'zustand';

import { AuthState } from '@/types';

export const useAuthStore = create<AuthState>((set, get) => ({
    isAuthenticated: false,
    setIsAuthenticated: (value) => set({ isAuthenticated: value }),

    userInfo: null,
    setUserInfo: (userInfo) => set({ userInfo }),

    // 소셜로그인 상태 세팅
    isSocialChecking: false,
    setIsSocialChecking: (value) => set({ isSocialChecking: value }),
}));

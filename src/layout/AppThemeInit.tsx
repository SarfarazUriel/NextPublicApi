//**********************************
// Page        : Layout - 최초 테마 설정
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import { useEffect } from "react";

//Zustand store
import { useThemeStore } from '@/store/themeStore';

export default function AppThemeInit() {
    useEffect(() => {
        const { initializeTheme } = useThemeStore.getState();
        initializeTheme();
    }, []);

    return null;
}
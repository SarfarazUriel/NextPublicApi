//**********************************
// Page        : AppTopButton - DarkMode Button
// Creator     : Choi Sung il
//**********************************

'use client'

//React & Next.js
import React, { useCallback } from 'react';

//Zustand store
import { useThemeStore } from '@/store/themeStore';

const DarkMode = () => {
    const { theme, switchTheme } = useThemeStore();

    const onButtonClick = useCallback(() => {
        switchTheme();
    }, [switchTheme]);

    return (
        <button type="button" onClick={onButtonClick} className="p-link layout-topbar-button">
            <img
                src={theme === 'dark' ? '/image/main/topbar_ico_light.svg' : '/image/main/topbar_ico_dark.svg' }
                alt="다크모드 토글" style={{ width: "33px", height: "33px" }}
            />
        </button>
    );
};

export default DarkMode;
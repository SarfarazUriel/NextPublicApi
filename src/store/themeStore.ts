//**********************************
// Page        : Zustand - themeStore
// Creator     : Choi Sung il
//**********************************

import { create } from 'zustand';

import { ThemeState } from '@/types';

const themes = ['light', 'dark'];
const themeClassNamePrefix = 'dx-swatch-';

function getNextTheme(theme = '') {
    return themes[themes.indexOf(theme) + 1] || themes[0];
}

export const useThemeStore = create<ThemeState>((set, get) => ({
    theme: 'light',
    isDark: false,

    initializeTheme: () => {
        const currentTheme = get().theme;

        if (typeof window !== 'undefined') {
            const viewportElement = document.querySelector('.dx-viewport');
            if (viewportElement && !viewportElement.className.includes(themeClassNamePrefix)) {
                viewportElement.classList.add(themeClassNamePrefix + currentTheme);
            }
        }
    },

    switchTheme: () => {
        const prevTheme = get().theme;
        const isCurrentThemeDark = prevTheme === 'dark';
        const newTheme = getNextTheme(prevTheme);

        if (typeof window !== 'undefined') {
            const viewportElement = document.querySelector('.dx-viewport');
            if (viewportElement) {
                viewportElement.classList.replace(
                    themeClassNamePrefix + prevTheme,
                    themeClassNamePrefix + newTheme
                );

                const additionalClassNamePrefix = themeClassNamePrefix + 'additional';
                const additionalClassNamePostfix = isCurrentThemeDark ? '-' + prevTheme : '';
                const additionalClassName = `${additionalClassNamePrefix}${additionalClassNamePostfix}`;

                viewportElement
                    .querySelector(`.${additionalClassName}`)?.classList
                    .replace(
                        additionalClassName,
                        additionalClassNamePrefix + (isCurrentThemeDark ? '' : '-dark')
                    );
            }
        }

        set({ theme: newTheme, isDark: newTheme === 'dark' });
    }
}));

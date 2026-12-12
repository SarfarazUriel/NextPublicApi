//**********************************
// Page        : Zustand - tabStore
// Creator     : Choi Sung il
//**********************************

import { create } from 'zustand';

import { TabState } from '@/types';

export const useTabStore = create<TabState>((set, get) => ({
    tabs: [],
    setTabs: (tabs) => set({ tabs }),

    activeIndex: 0,
    setActiveIndex: (index) => set({ activeIndex: index }),

    addTab: (tab) => {
        const { tabs } = get();
        const existingIndex = tabs.findIndex(t => t.id === tab.id);
        if (existingIndex !== -1) {
            set({ activeIndex: existingIndex });
            return;
        }

        set(state => ({
            tabs: [...state.tabs, tab],
            activeIndex: state.tabs.length,
        }));
    },
    removeTab: (id) => {
        const { tabs, activeIndex } = get();
        const idx = tabs.findIndex(t => t.id === id);
        if (idx === -1) return;

        const newTabs = tabs.filter(t => t.id !== id);
        let newActiveIndex = activeIndex;

        if (activeIndex === idx) {
            newActiveIndex = idx >= newTabs.length ? newTabs.length - 1 : idx;
        } else if (activeIndex > idx) {
            newActiveIndex = activeIndex - 1;
        }

        set({
            tabs: newTabs,
            activeIndex: newActiveIndex >= 0 ? newActiveIndex : 0,
        });
    },
}));
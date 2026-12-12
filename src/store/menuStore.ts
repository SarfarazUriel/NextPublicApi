//**********************************
// Page        : Zustand - menuStore
// Creator     : Choi Sung il
//**********************************

import { create } from 'zustand';

import { MenuState } from '@/types';

export enum MenuStatus {
    Closed = 1,
    Opened = 2,
    TemporaryOpened = 3
}

export const useMenuStore = create<MenuState>((set, get) => ({
    menus: [],
    setMenus: (menus) => set({ menus }),

    selectMenuId: null,
    setSelectMenuId: (id) => set({ selectMenuId: id }),

    menuStatus: MenuStatus.Opened,
    setMenuStatus: (status) => set({ menuStatus: status }),

    toggleMenu: () => {
        const { menuStatus } = get();
        if (menuStatus === MenuStatus.Closed) {
            set({ menuStatus: MenuStatus.Opened });
            return;
        }
        if (menuStatus === MenuStatus.TemporaryOpened) {
            set({ menuStatus: MenuStatus.Opened });
            return;
        }
        else {
            set({ menuStatus: MenuStatus.Closed });
            return;
        }
    },
}));

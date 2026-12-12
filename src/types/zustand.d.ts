import { dxTabPanelItem } from "devextreme/ui/tab_panel";
import React from "react";

/**
 * ThemeState 타입은 테마 상태를 관리하는 데 필요한 속성과 메서드를 정의합니다.
 * theme - 현재 테마 이름을 나타내는 문자열입니다.
 * isDark - 현재 테마가 어두운 모드인지 여부를 나타내는 불리언 값입니다.
 * switchTheme - 테마를 전환하는 함수입니다.
 * initializeTheme - 초기 테마를 설정하는 함수입니다.
 **/
export type ThemeState = {
    theme: string;
    isDark: boolean;
    switchTheme: () => void;
    initializeTheme: () => void;
};

/**
 * MenuStatus 타입은 메뉴의 상태를 나타내는 문자열입니다.
 * setMenuStatus - 메뉴 상태를 설정하는 함수입니다.
 * toggleMenu - 메뉴 상태를 토글하는 함수입니다.
 **/
export type MenuState = {
    menus: any[];
    setMenus: (menu: any[]) => void;

    selectMenuId: string;
    setSelectMenuId: (id: string) => void;

    menuStatus: MenuStatus;
    setMenuStatus: (status: MenuStatus) => void;
    toggleMenu: () => void;
}

/**
 * TabItem 타입은 탭의 속성을 정의합니다.
 * label - 탭의 표시 이름을 나타내는 문자열입니다.
 * path - 탭의 경로를 나타내는 문자열입니다.
 * content - 탭의 콘텐츠를 나타내는 React 노드입니다.
 * version - 탭의 버전을 나타내는 문자열입니다.
 **/
export interface TabItem {
    id: string;
    label: string;
    path: string;
    content: any; // React.ReactNode | React.ReactElement;
    version: string;
    // instance?: any; // 컴포넌트 인스턴스 저장용
}

/**
 * TabState 타입은 탭 상태를 관리하는 데 필요한 속성과 메서드를 정의합니다.
 * tabs - 현재 열려 있는 탭들의 배열입니다.
 * setTabs - 탭 배열을 설정하는 함수입니다.
 * activeIndex - 현재 활성화된 탭의 인덱스입니다.
 * setActiveIndex - 활성화된 탭의 인덱스를 설정하는 함수입니다.
 * addTab - 새로운 탭을 추가하는 함수입니다.
 * removeTab - 특정 경로의 탭을 제거하는 함수입니다.
 **/
export type TabState = {
    tabs: TabItem[];
    setTabs: (tab: TabItem[]) => void;

    activeIndex: number;
    setActiveIndex: (index: number) => void;

    addTab: (tab: TabItem) => void;
    removeTab: (path: string) => void;
}

/**
 * AuthState 타입은 토큰정보를 관리하는데 필요한 속성과 메서드를 정의합니다.
 **/
export type AuthState = {
    isAuthenticated: boolean;
    setIsAuthenticated: (value: boolean) => void;

    userInfo?: any[];
    setUserInfo?: (userInfo: any[]) => void;

    /// 소셜 로그인 상태
    isSocialChecking: boolean;
    setIsSocialChecking: (value: boolean) => void;
}

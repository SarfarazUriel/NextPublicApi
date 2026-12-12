import React from "react";

import { ButtonTypes } from 'devextreme-react/button';

/**
 * HandleState 타입은 상태를 처리하는 함수의 타입을 정의합니다.
 **/
export type HandleState = () => void;

/**
 * AppTopProps 인터페이스는 상단 메뉴 영역에 대한 속성을 정의합니다.
 * toggleMenu - 메뉴를 토글할 때 호출되는 함수입니다.
 * 이 함수는 ButtonTypes.ClickEvent 타입의 이벤트를 인자로 받습니다.
 **/
export type AppTopProps = {

}

/**
 * AppMenuProps 인터페이스는 메뉴 영역에 대한 속성을 정의합니다.
 * selectedItemChanged - 선택된 메뉴 아이템이 변경될 때 호출되는 콜백 함수입니다.
 * openMenu - 메뉴를 열 때 호출되는 함수입니다.
 * compactMode - 메뉴가 컴팩트 모드인지 여부를 나타내는 불리언 값입니다.
 * onMenuReady - 메뉴가 준비되었을 때 호출되는 콜백 함수입니다.
 **/
export interface AppMenuProps {
    selectedItemChanged: (e: TreeViewTypes.ItemClickEvent) => void;
    compactMode: boolean;
    onMenuReady?: (e: TreeViewTypes.ContentReadyEvent) => void;
    toggleMenu: (e: any) => void;
}

export type ProfileProps = {
    onClose?: any;
}

export interface TabProps {
    key: string;
    id: string;
    label: string;
    isActive: boolean;
    onClose: () => void;
    onClick: () => void;
    onChange: (el: HTMLElement) => void;
    onContextMenuAction: (action: 'closeCurrent' | 'closeAll', label: string) => void;
}

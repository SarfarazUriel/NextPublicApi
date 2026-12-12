//**********************************
// Page        : Layout 
// Creator     : Choi Sung il
//**********************************

'use client';

import React, { useCallback, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';

import { ScrollView, ScrollViewRef } from 'devextreme-react/scroll-view';
import type { TreeViewTypes } from 'devextreme-react/tree-view';

//Layout
import AppTopbar from './AppTopbar';
import AppSplitMenu from './AppSplitMenu';
import TabList from './AppTab/TabList';

//Utils
import { useScreenSize, addTabItem } from '@/utils';

//Zustand
import { useMenuStore, MenuStatus } from '@/store/menuStore';
import { useTabStore } from '@/store/tabStore';

const Layout = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter();
    const scrollViewRef = useRef<ScrollViewRef>(null);
    const { isXSmall, isLarge } = useScreenSize();
    const { setSelectMenuId, menuStatus, setMenuStatus, toggleMenu } = useMenuStore();
    const { addTab } = useTabStore();

    const onNavigationChanged = useCallback(({ itemData, event, node }: TreeViewTypes.ItemClickEvent) => {
        //메뉴 상태가 닫혀있거나 선택된 노드이거나 하위 메뉴가 있는 경우 이벤트 중단
        if (menuStatus === MenuStatus.Closed || (itemData?.CHILD_LIST && itemData.CHILD_LIST.length > 0)) {
            event?.preventDefault();
            return;
        }

        addTabItem(addTab, itemData, null);
        setSelectMenuId(itemData.CHILD_LIST.length == 0 ? itemData.MENUID : null);

        scrollViewRef.current?.instance().scrollTo(0);

        if (!isLarge) {
            event?.stopPropagation();
        }
    }, [router, menuStatus, isLarge]);

    const isMenuOpen = menuStatus !== MenuStatus.Closed;

    const menuWidth = useMemo(() => {
        switch (menuStatus) {
            case MenuStatus.TemporaryOpened:
                return 400;
            case MenuStatus.Opened:
                return 180;
            case MenuStatus.Closed:
                return 63;
        }
    }, [menuStatus]);

    return (
        <div className="layout-root">
            {/* 왼쪽 메뉴 영역 */}
            <aside className="sidebar" style={{ width: `${menuWidth}px` }}>
                <AppSplitMenu
                    compactMode={!isMenuOpen}
                    selectedItemChanged={onNavigationChanged}
                    toggleMenu={toggleMenu}
                />
            </aside>

            {/* 오른쪽 전체 영역 (헤더 + 콘텐츠) */}
            <div className="main-content">
                <AppTopbar />

                <TabList />
                <ScrollView ref={scrollViewRef} className="with-footer">
                    <div className="content">{children}</div>
                </ScrollView>
            </div>
        </div>
    );
};

export default Layout;
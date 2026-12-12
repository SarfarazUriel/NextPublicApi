//**********************************
// Page        : Layout - Menu
// Creator     : Choi Sung il
//**********************************

'use client'

//React & Next.js
import React, { useEffect, useRef, useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';

//Devextreme 
import { TreeView, TreeViewRef } from 'devextreme-react/tree-view';
import Tooltip from 'devextreme-react/tooltip';

//Utils
import { postApi } from '@/utils';

//Types
import type { AppMenuProps } from '@/types';

//Zustand store
import { useThemeStore } from '@/store/themeStore';
import { useMenuStore, MenuStatus } from '@/store/menuStore';

//메뉴 이미지
const CustomItem = (item) => {
    const { t: glossary } = useTranslation("GLOSSARY");

    const isTopMenu = item.UPR_MENUID == null || item.UPR_MENUID == '';
    const topImgRef = useRef<HTMLImageElement>(null);
    const isMidMenu = item.UPR_MENUID != null && item.UPR_MENUID != '' && item.CHILD_LIST.length != 0;
    const midImgRef = useRef<HTMLImageElement>(null);
    const isSubMenu = item.CHILD_LIST.length == 0;
    const subImgRef = useRef<HTMLImageElement>(null);

    const divId = `treeview-item-${item.MENUID}`;

    return (
        <div id={divId} style={{ display: 'flex', width: "100%", height: "100%", overflow: 'hidden', alignItems: 'center' }}>
            {/* 대메뉴 아이콘 */}
            {isTopMenu && (
                <>
                    <div style={{ width: 20, height: 20, marginRight: 5 }}>
                        {item.MENU_ICON_L && (
                            <img
                                ref={topImgRef}
                                src={`/image/common/${item.MENU_ICON_L}`}
                                style={{ width: 20, height: 20 }}
                                onError={() => topImgRef.current.style.display = 'none'}
                            />
                        )}
                    </div>
                    <span>{glossary(item.MENU_GLSRCD)}</span>
                </>

            )}

            {/* 중메뉴 아이콘 */}
            {isMidMenu && (
                <>
                    <div style={{ width: 20, marginRight: 1, display: 'none' }}>
                        <img
                            ref={midImgRef}
                            src={`/image/common/ico_menu_folder.png`}
                            onError={() => midImgRef.current.style.display = 'none'}
                        />
                    </div>
                    <span className='fb'>{glossary(item.MENU_GLSRCD)}</span>
                </>

            )}

            {/* 소메뉴 아이콘 */}
            {isSubMenu && (
                <>
                    <div style={{ width: 20, marginRight: 1, marginLeft: 8, display: 'none' }}>
                        <img
                            ref={subImgRef}
                            /* src={`/image/common/ico_menu_file.png`} */
                            onError={() => subImgRef.current.style.display = 'none'}
                        />
                    </div>
                    <span className='fn'>{glossary(item.MENU_GLSRCD)}</span>
                </>
            )}

            <Tooltip
                key={`tooltip-${item.MENUID}`}
                target={`#${divId}`}
                showEvent={{ name: "mouseenter", delay: 500 }} // 500ms 후 표시
                hideEvent="mouseleave"
                position="right"
                contentRender={() => <div>[{item.MENUID}] {glossary(item.MENU_GLSRCD)}</div>}
            />
        </div>
    );
};

//대메뉴 
const TopMenu = ({ topMenuItems, onTopMenuItemClick, selectTopMenuId }) => {
    const topMenuTreeViewRef = useRef(null);
    const topMenuTreeView = topMenuTreeViewRef.current?.instance();

    useEffect(() => {
        if (!topMenuTreeView) {
            return;
        }

        if (selectTopMenuId !== undefined) {
            topMenuTreeView.selectItem(selectTopMenuId?.MENUID);
        }
    }, [topMenuTreeView, selectTopMenuId]);

    return (
        <TreeView
            ref={topMenuTreeViewRef}

            //데이터
            items={topMenuItems}
            keyExpr="MENUID"
            displayExpr="MENUNM"
            itemRender={CustomItem}

            //설정
            width={'100%'}
            selectionMode={'single'}
            onItemClick={onTopMenuItemClick}
            focusStateEnabled={false}
        />
    );
};

//중/소메뉴 
const SubMenu = ({ subMenuItems, onSubMenuItemClick, compactMode, selectMenuId, onMenuReady }) => {
    const subMenutreeViewRef = useRef(null);
    const subMenutreeView = subMenutreeViewRef.current?.instance();

    useEffect(() => {
        if (!subMenutreeView) {
            return;
        }

        if (selectMenuId !== undefined) {
            subMenutreeView.selectItem(selectMenuId);
        }

        if (compactMode) {
            subMenutreeView.collapseAll();
        }
    }, [subMenutreeView, selectMenuId, compactMode]);

    return (
        <TreeView
            ref={subMenutreeViewRef}

            //데이터
            items={subMenuItems}
            keyExpr="MENUID"
            displayExpr="MENUNM"
            itemsExpr="CHILD_LIST"
            itemRender={CustomItem}

            //설정
            width={'100%'}
            selectionMode={'single'}
            onItemClick={onSubMenuItemClick}
            onSelectionChanged={selectMenuId}
            expandEvent={'click'}
            onContentReady={onMenuReady}
            focusStateEnabled={false}

            searchEnabled={true}
            searchExpr={["MENUNM_ALL", "MENUID"]}
            searchMode="contains"
        />
    );
}

export default function AppMenu(props: AppMenuProps) {
    const { selectedItemChanged, compactMode, onMenuReady, toggleMenu } = props;

    const { i18n } = useTranslation();
    const { t: glossary } = useTranslation("GLOSSARY");

    const wrapperRef = useRef<HTMLDivElement>(null);

    const [menuItems, setMenuItems] = useState<any[]>([]);
    const [selectTopMenuItems, setSelectTopMenuItems] = useState<any>(null);
    const [topMenuItems, setTopMenuItems] = useState<any[]>([]);
    const [subMenuItems, setSubMenuItems] = useState<any[]>([]);

    const { isDark } = useThemeStore.getState();
    const { menus, setMenus, selectMenuId, menuStatus, setMenuStatus } = useMenuStore.getState();

    //마운트 및 언어변경 시 메뉴 데이터 가져오기  
    useEffect(() => {
        const getMenuList = async () => {
            try {
                const response = await postApi('/api/ZMSERVICE_MENULIST', {
                    A_MENUID: "",
                });

                if (response.ErrorCode == 0) {
                    const menuList = response.outds1;

                    //실제 사용되는 메뉴 Zustand 저장
                    const pMenus = menuList.filter(menu => menu.MENU_TYPE === 'P');
                    setMenus(pMenus);

                    //메뉴 트리 구성
                    const treemenuList = buildMenuTree(menuList);
                    setMenuItems(treemenuList);
                } else {
                    console.error(response.ErrorMsg);
                }
            } catch (error) {
                console.error('API 요청 중 오류 발생:', error);
            }
        };

        getMenuList();
    }, []);

    //메뉴 트리구조 생성
    const buildMenuTree = (menuList: any) => {
        const menuMap = new Map<number, any>();

        //매핑 및 경로
        menuList.forEach(item => {
            menuMap.set(item.MENUID, { ...item, CHILD_LIST: [] });
        });

        const tree: any = [];

        menuList.forEach(item => {
            //대메뉴 
            if (item.UPR_MENUID == null) {
                tree.push(menuMap.get(item.MENUID)!);
            }
            //상위메뉴 찾아 하위로 추가
            else {
                const parent = menuMap.get(item.UPR_MENUID);
                if (parent) {
                    if (!parent.CHILD_LIST) parent.CHILD_LIST = [];
                    parent.CHILD_LIST!.push(menuMap.get(item.MENUID)!);
                }
            }
        });

        return tree;
    };

    //메뉴 데이터 변경 시
    useEffect(() => {
        const topMenus = menuItems.filter(item => item.UPR_MENUID == null || item.UPR_MENUID == '');
        setTopMenuItems(topMenus);
    }, [menuItems]);

    useEffect(() => {
        if (selectTopMenuItems && selectTopMenuItems.MENUID) {
            const newTopMenu = menuItems.find(item => item.MENUID === selectTopMenuItems.MENUID);
            setSubMenuItems(newTopMenu?.CHILD_LIST ?? []);
        } else {
            setSubMenuItems([]);
        }
    }, [menuItems, selectTopMenuItems]);

    //대메뉴 클릭 이벤트
    const handleTopMenuItemClick = useCallback((e) => {
        setMenuStatus(MenuStatus.TemporaryOpened);

        const selectedTopMenu = e.itemData;
        if (selectedTopMenu && selectedTopMenu.CHILD_LIST) {
            setSelectTopMenuItems(selectedTopMenu);
            setSubMenuItems(selectedTopMenu.CHILD_LIST);
        }
    }, []);

    //중/소메뉴 클릭 이벤트
    const handleSubMenuItemClick = useCallback((e) => {
        selectedItemChanged(e);
    }, [selectedItemChanged]);

    return (
        <>
            <div
                className={`dx-swatch-additional${isDark ? '-dark' : ''} side-navigation-menu`}
            >
                <div className='menu_logo' onClick={toggleMenu}>
                    <p>
                        <img src='/image/common/top_menu.png'></img>
                        <span>{glossary("ALLMENU")}</span>
                    </p>
                </div>

                <div className={'menu-container'}>
                    {/* 대메뉴 TreeView */}
                    <div className='lnb-menu' style={{ width: '80%' }}>
                        <TopMenu
                            topMenuItems={topMenuItems}
                            onTopMenuItemClick={handleTopMenuItemClick}
                            selectTopMenuId={selectTopMenuItems}
                        />
                    </div>

                    {/* 중/소메뉴 TreeView */}
                    <div className='sub-menu' style={{ width: '56%' }}>
                        <SubMenu
                            subMenuItems={subMenuItems}
                            onSubMenuItemClick={handleSubMenuItemClick}
                            compactMode={compactMode}
                            selectMenuId={selectMenuId}
                            onMenuReady={onMenuReady}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

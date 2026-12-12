//**********************************
// Page        : 레이아웃 Topbar - Tcode
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

//Devextreme
import { Autocomplete } from 'devextreme-react/autocomplete';

//Utils
import { addTabItem } from '@/utils';

//Zustand
import { useMenuStore } from '@/store/menuStore';
import { useTabStore } from '@/store/tabStore';

const Tcode = () => {
    const { t: glossary } = useTranslation("GLOSSARY");

    const [TcodeValue, setTCodeValue] = useState('');

    const { menus } = useMenuStore.getState();
    const { addTab } = useTabStore();

    //엔터 키 이벤트
    const onTcodeItemClick = ((e) => {
        const selectedMenu = menus.find(menu => menu.MENUID === e.itemData.MENUID);
        if (selectedMenu) {
            addTabItem(addTab, selectedMenu, null);
        }
    });

    const onTcodeKeyDown = useCallback((e) => {
        if (e.event.keyCode === 13) {
            const selectedMenu = menus.find(menu => menu.MENUID === TcodeValue);
            if (selectedMenu) {
                addTabItem(addTab, selectedMenu, null);
            }
        }
    }, [TcodeValue, menus, addTab]);

    //메뉴 아이템 
    const renderMenuItem = useCallback((itemData) => {
        if (itemData) {
            return (
                <div>
                    <div>[{itemData.MENUID}] {glossary(itemData.MENU_GLSRCD)}</div>
                </div>
            );
        }

        return null;
    }, []);

    return (
        <Autocomplete
            dataSource={menus}
            value={TcodeValue}
            valueExpr="MENUID"

            searchEnabled={true}
            searchMode="contains"
            searchExpr="MENUNM_ALL"

            itemRender={renderMenuItem}

            placeholder="T-code"
            showClearButton={true}
            onValueChanged={(e) => setTCodeValue(e.value)}
            onKeyDown={onTcodeKeyDown}

            onItemClick={(e) => onTcodeItemClick(e)}
        />
    );
};

export default Tcode;

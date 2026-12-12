//React & Next.js
import React, { useEffect, useRef, useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';

//Devextreme 
import ContextMenu from 'devextreme-react/context-menu';

//Types
import type { TabProps } from '@/types';

export default function TabItem({ id, label, isActive, onClose, onClick, onChange, onContextMenuAction }: TabProps) {
    const divRef = useRef<HTMLDivElement>(null);
    const [menuVisible, setMenuVisible] = useState(false);
    const [menuPosition, setMenuPosition] = useState<{ x: number, y: number } | null>(null);

    const { t: glossary } = useTranslation("GLOSSARY");

    const contextMenuItems = [
        { text: glossary('CLOSE_CURRENT_TAB'), action: 'closeCurrent' },
        { text: glossary('CLOSE_ALL_TAB'), action: 'closeAll' },
    ];

    useEffect(() => {
        if (isActive && onChange && divRef.current) {
            onChange(divRef.current);
        }
    }, [isActive, onChange]);

    const handleClose = useCallback((e: React.MouseEvent) => {
        e.stopPropagation();
        onClose();
    }, [onClose]);

    //우클릭 이벤트
    const handleTabContextMenu = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();

        setMenuVisible(true);
    }, []);

    //컨텍스트 메뉴 클릭 이벤트
    const handleContextMenuItemClick = useCallback((e) => {
        setMenuVisible(false);
        setMenuPosition(null);

        const action = e.itemData.action as 'closeCurrent' | 'closeAll';

        //현재 탭 닫기 
        if (action === 'closeCurrent') {
            onClose();
        }
        //전체 탭 닫기 
        else if (action === 'closeAll') {
            onContextMenuAction(action, label);
        }
    }, [onClose, onContextMenuAction, label]);

    return (
        <div id={id} ref={divRef} className={`tab ${isActive ? 'active' : ''}`} onClick={onClick} onContextMenu={handleTabContextMenu}>
            <span>{label}</span>
            {label !== 'DashBoard' && (
                <button onClick={handleClose}>
                    <img src="image/common/tab_close.png" alt="logo" />
                </button>
            )}

            <ContextMenu
                dataSource={contextMenuItems}
                visible={menuVisible}
                target={`#${id}`}
                onItemClick={handleContextMenuItemClick}
                onHiding={() => setMenuVisible(false)}
            />
        </div>
    );
}
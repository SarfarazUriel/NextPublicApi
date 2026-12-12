//**********************************
// Page        : 메인화면 퀵메뉴
// Creator     : Choi Sung il
//**********************************

'use client';

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function QuickMenu({ isEditable, onAction }) {
    const { t: glossary } = useTranslation("GLOSSARY");

    const [quickOpen, setQuickOpen] = useState(false);

    const actionButtons = {
        save: { key: 'save', label: glossary('HOME_SAVE'), icon: <img src="/image/common/quickmenu_save.png" alt={glossary('HOME_SAVE')} /> },
        add: { key: 'add', label: glossary('HOME_ADD'), icon: <img src="/image/common/quickmenu_add.png" alt={glossary('HOME_ADD')} /> },
        edit: { key: 'edit', label: glossary('HOME_EDIT'), icon: <img src="/image/common/quickmenu_edit.png" alt={glossary('HOME_EDIT')} /> },
        cancel: { key: 'cancel', label: glossary('HOME_CANCEL'), icon: <img src="/image/common/quickmenu_cancel.png" alt={glossary('HOME_CANCEL')} /> },
    };

    const quickMenuButtons = isEditable
        ? [actionButtons.add, actionButtons.save, actionButtons.cancel]
        : [actionButtons.edit];

    return (
        <div className='quick-menu'>
            <div className={`menu-contents ${quickOpen ? "open" : ""}`}>
                <div className='menu-grid'>
                    {quickMenuButtons.map((menu) => (
                        <button
                            className='btn'
                            key={menu.key}
                            onMouseOver={(e) => e.currentTarget.style.background = "#262d32ff"}
                            onMouseOut={(e) => e.currentTarget.style.background = "#353c41"}
                            onClick={() => onAction(menu.key)}
                        >
                            <span className='ico'>{menu.icon}</span>
                            <span style={{ color: menu.key === 'cancel' ? '#ff453a' : 'inherit' }}>{menu.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className='menu-btn'>
                <button
                    className='push'
                    onClick={() => setQuickOpen(!quickOpen)}
                    onMouseOver={(e) => e.currentTarget.style.background = "#262d32ff"}
                    onMouseOut={(e) => e.currentTarget.style.background = "#353c41"}
                >
                    <img
                        src={quickOpen ? "/image/common/quickmenu_minus.png" : "/image/common/quickmenu_plus.png"}
                        alt={quickOpen ? "닫기" : "열기"}
                    />
                </button>
            </div>
        </div>
    );
}
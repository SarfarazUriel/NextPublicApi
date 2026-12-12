//**********************************
// Page        : Footer 컴포넌트
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXButton } from '@/components';

//Types
import { DetailFooterAreaProps } from '@/types';

/**
 * DetailFooterArea 컴포넌트는 상세화면 하단을 제공하는 UI 요소입니다.
 * @param param0 - DetailFooterAreaProps 타입의 객체로, 속성을 정의합니다.
 * @returns {JSX.Element} - 렌더링된 상단 바 컴포넌트입니다.
 **/
export default function DetailFooterArea(props: DetailFooterAreaProps) {
    const { menu_id, menuInfo, menuExInfo, hideButton, onAction, children } = props;

    const hideButtons = hideButton || [];
    const { t: glossary } = useTranslation('GLOSSARY');
    const menu = menuInfo?.[0];

    //메뉴 확장 버튼 
    const childrenButtons = menuExInfo
        ?.filter(btn => btn.BUTTON_PERM_YN == 'Y' && !hideButtons.includes(btn.BUTTONID))
        ?.map(btn => ({
            key: btn.BUTTONID,
            text: btn.BUTTONID,
            className: null,
            disabled: !(btn?.BUTTON_PERM_YN == 'Y')
        }));

    // 표시되는 버튼 전체 목록
    const actionButtons = [
        { key: 'BTN_CLOSE', text: 'BTN_CLOSE', className: 'close-btn' },
        ...childrenButtons || [],

        ...((menu?.PERM_DEL_YN == 'Y' && !hideButtons.includes('BTN_DELETE')) ? [{ key: 'BTN_DELETE', text: 'BTN_DELETE', className: 'delete-btn' }] : []),
        ...((menu?.PERM_DOWN_YN == 'Y' && !hideButtons.includes('BTN_DOWNLOAD')) ? [{ key: 'BTN_DOWNLOAD', text: 'BTN_DOWNLOAD', className: 'download-btn' }] : []),
        ...((menu?.PERM_PROC_YN == 'Y' && !hideButtons.includes('BTN_PROCESS')) ? [{ key: 'BTN_PROCESS', text: 'BTN_PROCESS', className: 'process-btn' }] : []),
        ...((menu?.PERM_PRT_YN == 'Y' && !hideButtons.includes('BTN_PRINT')) ? [{ key: 'BTN_PRINT', text: 'BTN_PRINT', className: 'print-btn' }] : []),
        ...((menu?.PERM_NEW_YN == 'Y' && !hideButtons.includes('BTN_NEW')) ? [{ key: 'BTN_NEW', text: 'BTN_NEW', className: 'new-btn' }] : []),
        ...((menu?.PERM_SER_YN == 'Y' && !hideButtons.includes('BTN_SEARCH')) ? [{ key: 'BTN_SEARCH', text: 'BTN_SEARCH', className: 'search-btn' }] : []),
        ...((menu?.PERM_UP_YN == 'Y' && !hideButtons.includes('BTN_UPLOAD')) ? [{ key: 'BTN_UPLOAD', text: 'BTN_UPLOAD', className: 'excel-btn' }] : []),
        ...((menu?.PERM_SAVE_YN == 'Y' && !hideButtons.includes('BTN_SAVE')) ? [{ key: 'BTN_SAVE', text: 'BTN_SAVE', className: 'submit-btn' }] : [])
    ];

    return (
        <div className="modal-footer">
            {actionButtons.map(({ key, text, className }) => {
                const childrenArray = Array.isArray(children) ? children : [children];
                const addButton = key === 'BTN_CLOSE' ? childrenArray : null;

                return (
                    <React.Fragment key={key}>
                        {addButton ? addButton : null}
                        <SXButton key={key} className={className} buttonText={glossary(text)} buttonKey={key} onButtonAction={onAction} />
                    </React.Fragment>
                )
            })}
        </div>
    );
}

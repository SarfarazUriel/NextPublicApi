//**********************************
// Page        : 타이틀 컴포넌트
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXButton } from '@/components';

//Utils 
import { postApi, showToast } from '@/utils';

//Types
import { TitleAreaProps } from '@/types';

/**
 * TitleArea 컴포넌트는 콘텐츠 영역의 상단을 구성하는 UI 요소입니다.
 * @param param0 - TitleAreaProps 타입의 객체로, 상단의 속성을 정의합니다.
 * @returns {JSX.Element} - 렌더링된 상단 바 컴포넌트입니다.
 **/
export default function TitleArea(props: TitleAreaProps) {
    const { menu_id, menuInfo, menuExInfo, hideButton, onAction, children } = props;

    const hideButtons = hideButton || [];
    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");
    const menu = menuInfo?.[0];

    const [isActive, setIsActive] = useState(menu?.FAV_YN == 'Y' ? true : false);

    //즐겨찾기 클릭 
    const handleToggle = async () => {
        const newValue = !isActive;

        setIsActive(newValue);

        await handleBookmark(newValue);
    };

    //즐겨찾기 등록/해제
    const handleBookmark = async (newValue) => {
        try {
            const response = await postApi('/api/ZMSERVICE_PUT_FAVMENULIST', {
                A_MENUID: menu_id,
                A_JOB: newValue ? 'INSERT' : 'DELETE'
            });

            if (response.ErrorCode === 0) {
                showToast(message(response.ErrorMsg), 'success', 3000);
            }
            else {
                showToast(response.ErrorMsg, 'error', 3000);
            }
        }
        catch (ex) {
            showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
        }
    }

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
        ...((menu?.PERM_SER_YN == 'Y' && !hideButtons.includes('BTN_SEARCH')) ? [{ key: 'BTN_SEARCH', text: 'BTN_SEARCH', disabled: !(menu?.PERM_SER_YN == 'Y'), className: 'gy' }] : []),
        ...((menu?.PERM_NEW_YN == 'Y' && !hideButtons.includes('BTN_NEW')) ? [{ key: 'BTN_NEW', text: 'BTN_NEW', disabled: !(menu?.PERM_SER_YN == 'Y') }] : []),
        ...((menu?.PERM_PRT_YN == 'Y' && !hideButtons.includes('BTN_PRINT')) ? [{ key: 'BTN_PRINT', text: 'BTN_PRINT', disabled: !(menu?.PERM_SER_YN == 'Y') }] : []),
        ...((menu?.PERM_UP_YN == 'Y' && !hideButtons.includes('BTN_UPLOAD')) ? [{ key: 'BTN_UPLOAD', text: 'BTN_UPLOAD', disabled: !(menu?.PERM_SER_YN == 'Y') }] : []),
        ...((menu?.PERM_PROC_YN == 'Y' && !hideButtons.includes('BTN_PROCESS')) ? [{ key: 'BTN_PROCESS', text: 'BTN_PROCESS', disabled: !(menu?.PERM_SER_YN == 'Y') }] : []),
        ...((menu?.PERM_DOWN_YN == 'Y' && !hideButtons.includes('BTN_DOWNLOAD')) ? [{ key: 'BTN_DOWNLOAD', text: 'BTN_DOWNLOAD', disabled: !(menu?.PERM_SER_YN == 'Y') }] : []),
        ...((menu?.PERM_SAVE_YN == 'Y' && !hideButtons.includes('BTN_SAVE')) ? [{ key: 'BTN_SAVE', text: 'BTN_SAVE', disabled: !(menu?.PERM_SER_YN == 'Y') }] : []),
        ...((menu?.PERM_DEL_YN == 'Y' && !hideButtons.includes('BTN_DELETE')) ? [{ key: 'BTN_DELETE', text: 'BTN_DELETE', disabled: !(menu?.PERM_SER_YN == 'Y') }] : []),

        ...childrenButtons || [],
        { key: 'BTN_CLOSE', text: 'BTN_CLOSE', className: 'bl' }
    ];

    return (
        <div className='content_top'>
            <div className='topbar'>
                <div className='tit_bar'>
                    <img src='image/content/title_bar.png'></img>
                    <p>{menu?.MENUNM} ({menu_id})</p>

                    {/*⭐ 북마크 버튼 */}
                    <div className='bookmark'>
                        <button
                            type="button"
                            className="bookmark-btn"
                            onClick={handleToggle}
                        >
                            <img
                                src={isActive ? "/image/content/ico_fav.png" : "/image/content/ico_fav_line.png"}
                                alt={isActive ? "북마크 켜짐" : "북마크 꺼짐"}
                            />
                        </button>
                    </div>
                </div>

                <div className='topbtn right'>
                    {actionButtons.map(({ key, text, className, disabled }) => {

                        return (
                            <React.Fragment key={key}>
                                <SXButton
                                    key={key}
                                    className={className}
                                    buttonText={glossary(text)}
                                    buttonKey={key}
                                    onButtonAction={onAction}
                                    disabled={disabled}
                                />
                            </React.Fragment>
                        )
                    })}
                </div>
            </div >
        </div >
    )
}

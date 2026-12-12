//**********************************
// Page        : AppTopButton - BookMark
// Creator     : Choi Sung il 
//**********************************

'use client';

//React & Next.js
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

//Devextreme
import Button from 'devextreme-react/button';
import { Popup } from 'devextreme-react/popup';

//Utils
import { postApi, showToast, addTabItem } from '@/utils';

//Zustand
import { useMenuStore } from '@/store/menuStore';
import { useTabStore } from '@/store/tabStore';

const BookMark = () => {
    const [visible, setVisible] = useState(false);
    const [favMenuItems, setFavMenuItems] = useState<any[]>([]);
    const buttonRef = useRef(null);

    const { addTab } = useTabStore();
    const { setSelectMenuId } = useMenuStore();

    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    //팝업 보이기
    const showPopup = useCallback(() => {
        if (!visible) {
            setVisible(true);
        }
    }, [visible]);

    //팝업 숨기기
    const hidePopup = useCallback(() => {
        if (visible) {
            setVisible(false);
        }
    }, [visible]);

    useEffect(() => {
        getFavList();
    }, [visible]);

    //즐겨찾기 목록 조회
    const getFavList = async () => {
        try {
            const response = await postApi('/api/ZMSERVICE_FAVMENULIST', {
                A_MENUID: "",
            });

            if (response.ErrorCode == 0) {
                setFavMenuItems(response.outds1);
            } else {
                console.error(response.ErrorMsg);
            }
        } catch (error) {
            console.error('API 요청 중 오류 발생:', error);
        }
    };

    //즐겨찾기 해제
    const handleBookmark = async (menu_id) => {
        try {
            const response = await postApi('/api/ZMSERVICE_PUT_FAVMENULIST', {
                A_MENUID: menu_id,
                A_JOB: 'DELETE'
            });

            if (response.ErrorCode === 0) {
                showToast(message(response.ErrorMsg), 'success', 3000);
                getFavList();
            }
            else {
                showToast(response.ErrorMsg, 'error', 3000);
            }
        }
        catch (ex) {
            showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
        }
    }

    return (
        <>
            <div ref={buttonRef} style={{ display: 'inline-block' }}>
                <Button
                    type="button"
                    className="p-link layout-topbar-button"
                    onClick={showPopup}
                >
                    <img src="/image/main/topbar_ico_menu.svg" style={{ width: '19px', height: '23px' }} alt={glossary("FAVMENU")} />
                </Button>
            </div>

            <Popup
                width={450}
                height="auto"
                maxHeight={600}
                visible={visible}
                dragEnabled={false}
                hideOnOutsideClick={true}
                onHiding={hidePopup}
                showCloseButton={true}
                showTitle={false}
                shading={false}
                style={{ display: 'none' }}
                position={{
                    my: 'right top',
                    at: 'right bottom',
                    of: buttonRef.current,
                    offset: '0 13',
                }}
            >
                <div className="menu-popup">
                    <div className="popup-header">
                        <span>{glossary("FAVMENU")}</span>
                    </div>

                    <ul>
                        <li>
                            <p>
                                <strong>{message("FAVMENU1")} </strong>
                                <span>{message("FAVMENU2")}</span>
                            </p>
                        </li>
                        <div className='favimg'><img src="/image/content/fav_img.png" /></div>
                    </ul>

                    <div className='star_menu'>
                        {favMenuItems.length > 0 ? (
                            favMenuItems.map((item) => (
                                <li key={item.MENUID}>
                                    <button
                                        type="button"
                                        onClick={() => handleBookmark(item.MENUID)}
                                    >
                                        <img src="/image/content/ico_fav.png" alt={glossary("FAVMENU")} />
                                    </button>

                                    <button className='btnspan' onClick={() => {
                                        addTabItem(addTab, item, null);
                                        setSelectMenuId(item.MENUID);
                                    }}>
                                        <strong>{glossary(`${item.MENUID}`)}</strong>&nbsp;&nbsp;{item.MENUNM_PATH}
                                    </button>
                                </li>
                            ))
                        ) : (
                            <p style={{ textAlign: 'center', color: '#838383' }}>{message("FAVMENU3")}</p>
                        )}
                    </div>
                </div>
            </Popup >
        </>
    );
};

export default BookMark;

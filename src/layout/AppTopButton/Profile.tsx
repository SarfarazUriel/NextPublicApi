//**********************************
// Page        : AppTopButton - Profile
// Creator     : Choi Sung il 
//**********************************

'use client';

// React & Next.js
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

//Devextreme 
import Button from 'devextreme-react/button';
import { Popup } from 'devextreme-react/popup';

//Components
import { SXPopup } from '@/components';
import EditProfile from '@/layout/AppTopButton/EditProfile'

//Utils
import { showToast, postApi } from '@/utils';

//Zustand store
import { useAuthStore } from '@/store/authStore';
import { useTabStore } from '@/store/tabStore';
import { useMenuStore, MenuStatus } from '@/store/menuStore';

const Profile = () => {
    const buttonRef = useRef(null);

    const [visible, setVisible] = useState(false);
    const [myInfoVisible, setMyInfoVisible] = useState(false);

    const { setIsAuthenticated, userInfo, setUserInfo } = useAuthStore();
    const { tabs, setTabs, removeTab, setActiveIndex } = useTabStore();
    const { selectMenuId, menuStatus, setMenuStatus } = useMenuStore.getState();

    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    //팝업 띄우기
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

    const handleMyInfo = useCallback(() => {
        setVisible(false);

        setMyInfoVisible(true);
    }, []);

    //로그아웃
    const handleLogout = async () => {
        try {
            const response = await postApi('/api/ZMSERVICE_LOGOUT', {});

            if (response.ErrorCode === 0) {
                //인증 정보, 유저 정보 초기화
                setIsAuthenticated(false);
                setUserInfo(null);

                //탭 초기화
                setTabs(tabs.filter(tab => tab.id === 'DashBoard'));
                setActiveIndex(0);

                //메뉴 접은 상태로 변경
                setMenuStatus(MenuStatus.Opened);
            }
            else {
                showToast(response.ErrorMsg, 'error', 3000);
            }
        }
        catch (ex) {
            showToast(message('ERROR') + `: ${ex}`, "error", 3000);
        }
    };

    return (
        <>
            <div ref={buttonRef} style={{ display: 'inline-block' }}>
                <Button
                    type="button"
                    className="p-link topbar_user"
                    onClick={showPopup}
                >
                    <img src="/image/main/topbar_ico_user.svg" style={{ width: '26px', height: '28px' }} alt="user Image" />
                </Button>
            </div>

            <Popup
                width={265}
                height={278}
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
                <div className="tb-content">
                    <div className='profile_img'>
                        <img src="/image/common/tb_popup_info.png" alt="Profile Image" />
                    </div>

                    <div className='profile-content'>
                        <div className="profile-text">
                            <div className="name"><img src="/image/common/g_dot.png" alt="" />{userInfo[0]?.USERNM}</div>
                            <div className="email">{userInfo[0]?.EMAIL_ADDR}</div>
                        </div>

                        <button className="info-btn" onClick={handleMyInfo}>{glossary('EDIT_PROFILE')}</button>
                        <button className="logout-btn" onClick={handleLogout}>{glossary('LOGOUT')}</button>
                    </div>
                </div>
            </Popup>

            {myInfoVisible && (
                <SXPopup
                    title={glossary("EDIT_PROFILE")}
                    width={500}
                    height={490}
                    visible={myInfoVisible}
                    onHiding={() => setMyInfoVisible(false)}
                >
                    <EditProfile
                        onClose={() => setMyInfoVisible(false)}
                    />
                </SXPopup>
            )}
        </>
    );
};

export default Profile;

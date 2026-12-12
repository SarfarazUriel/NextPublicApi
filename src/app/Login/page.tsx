//**********************************
// Page        : Login
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useState, useEffect } from 'react';

//Components
import Loading from '@/app/Common/Loading/Loading';
import { SXTextBox, SXCheckBox, SXSelectBox } from '@/components';

//Utils 
import i18n from '@/utils/Helper/i18n';
import { showToast, postApi, setDevLocale } from '@/utils';

//Hooks
import { useGlossaryInfo, useMessageInfo } from '@/hooks';

//Zustand store
import { useAuthStore } from '@/store/authStore';

export default function LoginPage() {
    //State
    const [langOptions, setLangOptions] = useState([]);
    const [selectedLang, setSelectedLang] = useState(null);
    const [userId, setUserId] = useState('');
    const [userPw, setUserPw] = useState('');
    const [checked, setChecked] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    //Custom Hooks & Store
    const { setIsAuthenticated, setUserInfo } = useAuthStore();

    const { glossaryReady, glossary } = useGlossaryInfo("");
    const { messageReady, message } = useMessageInfo("");
    const loading = !glossaryReady || !messageReady;

    //최초 마운트 시 
    useEffect(() => {
        const init = async () => {
            try {
                const response = await postApi('/api/ZMSERVICE_LANGUAGE', {});

                if (response.ErrorCode === 0 && response.outds1) {
                    const langValue = response.outds1.map(item => ({
                        TYPECD: item.LANGCD,
                        TYPENM: item.LANGNM,
                        DEFAULT_YN: item.DEFAULT_YN
                    }));

                    setLangOptions(langValue);

                    //기본 언어 설정
                    if (i18n.language == null || i18n.language == undefined || i18n.language == '') {
                        const defaultLang = langValue.find(opt => opt.DEFAULT_YN == 'Y');
                        if (defaultLang) {
                            setSelectedLang(defaultLang);
                        }
                        else {
                            setSelectedLang('EN');
                        }
                    }
                    else {
                        const defaultLang = langValue.find(opt => opt.TYPECD == i18n.language.substring(0, 2).toUpperCase());
                        if (defaultLang) {
                            setSelectedLang(defaultLang);
                        }
                        else {
                            setSelectedLang('EN');
                        }
                    }
                }
                else {
                    showToast(response.ErrorMsg, 'error', 3000);
                }
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, "error", 3000);
            }
        };

        const rememeberId = localStorage.getItem('UserId');
        if (rememeberId) {
            setUserId(rememeberId);
            setChecked(true);
        }

        init();
    }, []);

    //언어변경 
    useEffect(() => {
        if (selectedLang) {
            const langCode = selectedLang.TYPECD;

            setDevLocale(langCode);
            i18n.changeLanguage(langCode);
        }
    }, [selectedLang]);

    //로그인
    const handleLogin = async () => {
        try {
            if (isSubmitting) return;
            setIsSubmitting(true);

            //아이디 체크 
            if (userId.trim() == '') {
                showToast(message('MSG1002'), "error", 3000);
                return;
            }
            //비밀번호 체크
            else if (userPw.trim() == '') {
                showToast(message('MSG1003'), "error", 3000);
                return;
            }
            //언어 체크
            else if (selectedLang.TYPECD == null || selectedLang.TYPECD == undefined || selectedLang.TYPECD == '') {
                showToast(message('MSG2001'), "error", 3000);
                return;
            }

            if (checked) {
                localStorage.setItem('UserId', userId);
            }
            else {
                localStorage.removeItem('UserId');
            }

            const response = await postApi('/api/ZMSERVICE_LOGIN', {
                A_USERID: userId,
                A_PASSWD: userPw
            });

            if (response.ErrorCode == 0) {
                setIsAuthenticated(true);
                setUserInfo(response.outds1);
            }
            else if (response.ErrorCode) {
                showToast(message('ERROR') + ` : ${message(response.ErrorMsg)}`, 'error', 3000);
            }
            else {
                showToast(response.ErrorMsg, 'error', 3000);
            }
        }
        catch (ex) {
            showToast(message('ERROR') + `: ${ex}`, "error", 3000);
        }
        finally {
            setIsSubmitting(false);
        }
    };

    const navigateToPurchase1 = () => {
        window.location.href = "https://accounts.google.com/o/oauth2/v2/auth?client_id=414044920877-4rj01o8qckiinmtvu4n48n7l7lpuvd0m.apps.googleusercontent.com&redirect_uri=http://localhost:3000/OAuth/GoogleAuth&response_type=code&scope=email profile";
    };

    const navigateToPurchase2 = () => {
        window.location.href = "https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=rptTMyEjzbrmoNgajuDE&state=STATE_STRING&redirect_uri=http://localhost:3000/OAuth/NaverAuth";
    };

    if (!selectedLang) {
        return <Loading loading={true} />;
    }

    return (
        <Loading loading={loading}>
            <div className="login-body">
                <div className="corp-select">
                    <SXSelectBox
                        value={selectedLang.TYPECD}
                        onValueChanged={(e) => {
                            const selected = langOptions.find(opt => opt.TYPECD == e.value);

                            if (selected) {
                                setSelectedLang(selected);
                            }
                        }}
                        dataSource={langOptions}
                    />
                </div>

                <div className="login-container">
                    <div className="logo">
                        <img src="image/common/login_logo.png" alt="logo" />
                    </div>

                    <div className="idpw">
                        <SXTextBox value={userId} onValueChanged={(e) => setUserId(e.value)} placeholder={glossary('USER_ID')} onEnterKey={handleLogin} />
                        <SXTextBox value={userPw} onValueChanged={(e) => setUserPw(e.value)} placeholder={glossary('USER_PW')} mode="password" onEnterKey={handleLogin} />
                    </div>

                    <div className="login-bottom-contents">
                        <div className="loginchk">
                            <SXCheckBox value={checked} onValueChanged={(e) => setChecked(e.value)} />
                            <p>{glossary('REMEMBER_ME')}</p>
                        </div>

                        <div className="loginbtn1">
                            <button onClick={handleLogin}>
                                <span>{glossary('LOG_IN')}</span>
                            </button>
                        </div>

                        <div className="loginbtn2">
                            <button>
                                <div className="ml">
                                    <img src="/image/common/microsoft_logo.png" alt="Azure" />
                                </div>
                                <span>{glossary('AZURE_LOG_IN')}</span>
                            </button>

                            <button onClick={navigateToPurchase1}>
                                <div className="ml" >
                                    <img src="/image/common/google_logo.png" alt="Google" />
                                </div>
                                <span>{glossary('GOOGLE_LOG_IN')}</span>
                            </button>

                            <button onClick={navigateToPurchase2}>
                                <div className="ml" >
                                    <img src="/image/common/naver_logo.png" alt="Naver" />
                                </div>
                                <span>{glossary('NAVER_LOG_IN')}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Loading>
    );
}

//**********************************
// Page        : 로그인 
// Creator     : Choi Sung il 
//**********************************

'use client';

//React & Next.js
import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

//Hooks
import { useGlossaryInfo, useMessageInfo } from '@/hooks';

//Utils 
import { showToast, postApi } from '@/utils';

//Zustand
import { useAuthStore } from '@/store/authStore';
import { Loading } from '@/app/Common';

/**
 * LoginPage 컴포넌트는 로그인 페이지를 렌더링하는 React 컴포넌트입니다.
 * 이 컴포넌트는 사용자 ID와 비밀번호 입력 필드, 언어 선택 드롭다운,
 * 로그인 버튼 및 Azure 로그인 버튼을 포함합니다. 사용자가 입력한
 * 사용자 ID와 비밀번호를 검증하고, 성공적으로 로그인하면 JWT 토큰을
 * 로컬 스토리지에 저장하며, 홈 페이지로 리다이렉트합니다. 
 * 실패한 경우 에러 메시지를 표시합니다.
 */
const GoogleAuthPage = () => {
    const { glossaryReady } = useGlossaryInfo("");
    const { messageReady, message } = useMessageInfo("");
    const loading = !glossaryReady || !messageReady;

    //Language Options
    const langOptions = [
        { code: 'KO', label: '한국어' },
        { code: 'EN', label: 'English' }
    ];

    //Custom Hooks & Store
    const { setIsAuthenticated, setUserInfo, setIsSocialChecking } = useAuthStore();

    //Router & Dispatch
    const router = useRouter();

    // URL Params
    const searchParams = useSearchParams();// 파라메터 
    let code = searchParams.get("code");

    useEffect(() => {
    // 소셜로그인 상태가 false 일때만..
    if(!useAuthStore.getState().isSocialChecking)
    {
        if (code != null) {
            // 소셜로그인 처리 중
            setIsSocialChecking(true); 
            const init = async () => {
                try {
                    let url = "";
                    url = "/api/GOOGLE_OAUTH_LOGIN";

                    const response = await postApi(url, {
                        A_CODE: code,
                    });

                    if (response.ErrorCode === 0) {
                        setIsAuthenticated(true);
                        setUserInfo(response.outds1);

                        router.push('/');
                    } else {
                        //showToast(response.ErrorMsg, 'error', 3000);

                        setIsAuthenticated(false);
                        router.push('/');
                    }
                } catch (ex) {
                    //showToast('Google Login Failed' + `: ${ex}`, "error", 3000);
                    //router.push('/');
                } finally {
                    // 소셜로그인 처리 완료
                    setIsSocialChecking(false);
                }
            };

            init();
          
        }
    }} )

    return (
        <div className="Loginbody">
        </div>
    );
    
};

export default GoogleAuthPage;

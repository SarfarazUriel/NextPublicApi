//**********************************
// Page        : RootLayout 
// Creator     : Choi Sung il 
//**********************************

'use client';

//React & Next.js
import React, { useState, useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

//Css
import '../styles/index.scss';

//Layout
import Layout from '@/layout/layout';
import AppThemeInit from '@/layout/AppThemeInit'
import TabPanel from '@/layout/AppTab/TabPanel'

import Login from '@/app/Login/page';
import Loading from '@/app/Common/Loading/Loading';

import NaverLogin from './OAuth/NaverAuth/page';
import GoogleLogin from './OAuth/GoogleAuth/page';

//Hooks
import { useLayoutInfo } from '@/hooks';

//Utils 
import { postApi } from '@/utils';

//Zustand store
import { useAuthStore } from '@/store/authStore';

/**
 * RootLayoutProps는 전체 애플리케이션의 레이아웃을 정의하는 컴포넌트의 props 타입입니다.
 * children은 React 노드 타입으로, 이 레이아웃 컴포넌트의 자식 요소들을 나타냅니다.
 **/
interface RootLayoutProps {
    children: React.ReactNode;
}

/**
 * RootLayout 컴포넌트는 전체 애플리케이션의 레이아웃을 정의합니다.
 * @param param0 - RootLayoutProps 타입의 객체로, 애플리케이션의 레이아웃을 정의합니다.
 * @param {React.ReactNode} param0.children - 레이아웃 컴포넌트의 자식 요소들입니다.
 * @returns {JSX.Element} - 렌더링된 레이아웃 컴포넌트입니다.
**/
export default function RootLayout({ children }: RootLayoutProps) {
    const isDev = process.env.NEXT_PUBLIC_API_MODE_ENV === "development";
    const getTitle = () => (isDev ? "(개발모드) " : "") + "솔트소프트 SoltXUI 웹프레임워크(Soltsoft SoltXUI Webframework)";

    return (
        <html lang="ko" suppressHydrationWarning={true}>
            <head>
                <title>{getTitle()}</title>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="robots" content="noindex, nofollow" />

                <meta name="description" content="솔트소프트 웹프레임워크(Soltosoft Webframework)" />
                <meta name="keywords" content="솔트소프트 Soltsoft SoltXUI Framework Web React MES ERP POP SCM" />
                <meta name="author" content="솔트소프트 Soltsoft" />

                {/* 소셜 미디어 공유 (Open Graph) */}
                <meta property="og:type" content="website" />
                <meta property="og:title" content="솔트소프트 웹프레임워크(Soltosoft Webframework)" />
                <meta property="og:description" content="React 기반의 솔트소프트 웹프레임워크(Soltosoft Webframework)" />
                <meta property="og:image" content="/image/common/menu_logo.png" />
                <meta property="og:url" content="http://www.soltsoft.com" />

                {/* 트위터 카드 */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="솔트소프트 웹프레임워크(Soltosoft Webframework)" />
                <meta name="twitter:description" content="React 기반의 솔트소프트 웹프레임워크(Soltosoft Webframework)" />
                <meta name="twitter:image" content="/image/common/menu_logo.png" />

                {/* 파비콘 */}
                <link rel="icon" href="/favicon.ico" />
            </head>

            <body>
                <div className="dx-viewport dx-device-desktop dx-device-generic dx-theme-fluent dx-theme-fluent-typography dx-color-scheme-blue-light dx-swatch-light" suppressHydrationWarning={true}>
                    <AppThemeInit />
                    <div className="app">
                        <AppContent>{children}</AppContent>
                    </div>
                </div>
            </body>
        </html>
    );
}

/**
 * AppContent 컴포넌트는 애플리케이션의 주요 콘텐츠를 렌더링합니다.
 * 이 컴포넌트는 Layout과 AppTab 컴포넌트를 포함하여 애플리케이션의 구조를 정의합니다.
 * @param {Object} props - 컴포넌트의 props
 * @param {React.ReactNode} props.children - 자식 요소들
 **/
function AppContent({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, setIsAuthenticated, setUserInfo } = useAuthStore();
    const { loading, userInfo } = useLayoutInfo();

    useEffect(() => {
        // 유저정보가 있으면 인증 성공, 없으면 인증 실패
        if (loading && userInfo && userInfo.length > 0) {
            setIsAuthenticated(true);
            setUserInfo(userInfo);
        }
        else if (loading) {
            setIsAuthenticated(false);
            setUserInfo([]);
        }
    }, [loading, userInfo]);

    const pathname = usePathname();

    const url = () => {
        if (pathname == '/OAuth/GoogleAuth') {
            return <GoogleLogin />
        }
        else if (pathname == '/OAuth/NaverAuth') {
            return <NaverLogin />
        }
        else {
            return <Login />
        }
    }

    return (
        <Loading loading={!loading}>
            {isAuthenticated ? (
                <Layout>
                    <TabPanel />
                </Layout>
            ) : (
                url()
            )}
        </Loading>
    );
}

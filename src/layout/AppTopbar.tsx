//**********************************
// Page        : Layout - Topbar
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React from 'react';

//Devextreme 
import Toolbar, { Item } from 'devextreme-react/toolbar';

//Layout
import { LangSelector, DarkMode, Expand, Alarm, Chatbot, Profile, BookMark, Tcode } from '@/layout/AppTopButton';

//Types
import type { AppTopProps } from '@/types';

export default function AppTopbar(props: AppTopProps & { className?: string }) {
    const { className } = props;

    return (
        <header className={`header-component ${className ?? ''}`}>
            <div className='logo'><img src='/image/common/top_logo.png'></img></div>
            <Toolbar className={'header-toolbar'}>
                <Item
                    location={'before'}
                    cssClass={'header-title'}
                />

                <Item location={'after'}>
                    <Tcode />

                    <LangSelector />

                    <DarkMode />

                    <Expand />

                    <Chatbot />

                    <Alarm />

                    <BookMark />

                    <Profile />
                </Item>
            </Toolbar>
        </header>
    );
}

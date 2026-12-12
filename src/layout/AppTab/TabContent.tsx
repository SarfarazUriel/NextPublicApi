//**********************************
// Page        : Layout - TabContent
// Creator     : Kim Geon Woo
//**********************************

'use client';

//React & Next.js
import React from 'react';

//ErrorPage
import { SXErrorBoundary, SXPageNotFound } from '@/components/ErrorPage'

export const TabContent = React.memo(({ data, index }: { data: any, index: number }) => {
    const Content = data?.content;

    if (!Content) return <SXErrorBoundary><SXPageNotFound /></SXErrorBoundary>;

    return (
        <SXErrorBoundary>
            <Content />
        </SXErrorBoundary>
    );
})

TabContent.displayName = 'TabContent';
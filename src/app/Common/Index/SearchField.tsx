//**********************************
// Page        : 검색조건 상세 컴포넌트
// Creator     : Choi Sung il
//**********************************

import React from 'react';

export interface SearchFieldProps {
    label: string;
    mode?: 'check';
    children: React.ReactNode;
    labelWidth?: string;
}

export default function SearchField(props: SearchFieldProps) {
    const { label, mode, children, labelWidth } = props;

    if (mode === 'check') {
        return (
            <>
                <div className="condition-label" style={{ width: '95px' }}>
                    <span>{label}</span>
                </div>
                {children}
            </>
        );
    }

    return (
        <div className="condition-label" style={labelWidth ? { display: 'flex', width: labelWidth } : {}}>
            <span className='spanlb'>
                {label}
            </span>
            {children}
        </div>
    );
}
//**********************************
// Page        : 검색조건 컴포넌트
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//Types
import { SearchAreaProps } from '@/types';

/**
 * SearchArea 컴포넌트는 검색조건을 제공하는 UI 요소입니다.
 * @param param0 - SearchAreaProps 타입의 객체로, 검색조건의 속성을 정의합니다.
 * @returns {JSX.Element} - 렌더링된 상단 바 컴포넌트입니다.
 **/
export default function SearchArea(props: SearchAreaProps) {
    const { children } = props;

    return (
        <div className='condition-container'>
            <div className="condition">
                {children}
            </div>
        </div>
    );
}

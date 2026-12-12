//**********************************
// Page        : 로딩 컴포넌트
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//Types
import { LoadingProps } from '@/types';

/**
 * Loading 컴포넌트는 로딩 상태를 나타내는 UI 요소입니다.
 * 로딩 중일 때는 로딩 애니메이션을 표시하고, 로딩이 완료되면 자식 요소들을 렌더링합니다.
 * 로딩 상태가 true인 경우, 로딩 중인 상태를 나타내고, false인 경우 자식 요소들을 렌더링합니다.
 * @component
 * @param param0 - LoadingProps 타입의 객체로, 로딩 상태와 자식 요소들을 정의합니다.
 * @param {boolean} param0.loading - 로딩 상태를 나타내는 불리언 값입니다. true이면 로딩 중임을 나타내고, false이면 로딩이 완료된 상태입니다.
 * @param {React.ReactNode} param0.children - 로딩이 완료된 후 렌더링할 자식 요소들입니다. React 노드 타입으로, 문자열, JSX 요소 등 다양한 형태를 가질 수 있습니다.
 * @returns {JSX.Element} - 렌더링된 로딩 컴포넌트입니다. 로딩 상태가 true이면 로딩 중인 상태를 나타내고, false이면 로딩이 완료된 상태입니다.
 **/
export default function Loading(props: LoadingProps) {
    const { loading, children } = props;

    if (loading) {
        return (
            <div className="loader"></div>
        );
    }
    else {
        return (
            <>
                {children}
            </>
        );
    }
}

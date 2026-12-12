//**********************************
// Page        : types Import/Export
// Creator     : Choi Sung il
//**********************************

import { ReactNode } from 'react';

/**
 * LoadingProps 인터페이스는 로딩 상태를 나타내는 속성을 정의합니다.
 * loading: boolean - 로딩 상태를 나타내는 불리언 값입니다. true이면 로딩 중임을 나타내고, false이면 로딩이 완료되었음을 나타냅니다.
 * children?: ReactNode | ReactNode[] - 로딩 상태에 따라 렌더링될 자식 요소를 나타냅니다. 선택적 속성으로, 로딩 중일 때 표시할 내용이나 로딩이 완료된 후에 표시할 내용을 포함할 수 있습니다.
 * 이 인터페이스는 로딩 컴포넌트에서 사용되어 로딩 상태에 따라 UI를 조정하는 데 사용됩니다. 
 **/
export interface LoadingProps {
    loading: boolean;
    children?: ReactNode | ReactNode[];
}

/**
 * TitleAreaProps 인터페이스는 콘텐츠 영역의 상단 부분에 대한 속성을 정의합니다.
 * formCd: string - 폼 코드로, 콘텐츠 영역의 특정 폼을 식별하는 데 사용됩니다.
 * glossary: (key: string) => string - 키를 입력받아 해당 키에 대한 용어를 반환하는 함수입니다. 이 함수는 콘텐츠 영역에서 다국어 지원을 위해 사용될 수 있습니다.
 * menuInfo: any[] - 메뉴 정보 배열로, 콘텐츠 영역에서 표시할 메뉴 항목들을 포함합니다.
 * onAction?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>, action: string) => Promise<void> | void | undefined;
 * children?: ReactNode | ReactNode[] - 상단 부분에 표시할 자식 요소를 나타냅니다. 선택적 속성으로, 로딩 중일 때 표시할 내용이나 로딩이 완료된 후에 표시할 내용을 포함할 수 있습니다.
 **/
export interface TitleAreaProps {
    menu_id: string;
    menuInfo: any[];
    menuExInfo?: any[];
    hideButton?: string[];
    onAction?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>, action: string, text?: string) => Promise<void> | void | undefined;
    children?: ReactNode | ReactNode[];
}

/**
 * SearchAreaProps 인터페이스는 콘텐츠 영역의 검색 부분에 대한 속성을 정의합니다.
 * children?: React.ReactNode - 검색 입력 필드 아래에 추가로 표시할 자식 요소를 나타냅니다. 이 속성은 선택적이며, 검색 입력 필드와 함께 표시될 추가 UI 요소를 포함할 수 있습니다.
 **/
export interface SearchAreaProps {
    children?: React.ReactNode;
};

export interface SearchFieldProps {
    label?: string;
    mode?: string;
    children?: React.ReactNode;
};

/**
 * DetailProps 인터페이스는 상세화면에 대한 속성을 정의합니다.
 **/
export interface DetailProps {
    selectData?: Record<string, any>
    conditionData?: Record<string, any>
    menuInfo?: any[];
    menuExInfo?: any[];
    typeInfo?: any[];
    onClose?: any;
    onAction?: (e?: React.MouseEvent<HTMLButtonElement, MouseEvent>, action: string, text?: string) => Promise<void> | void | undefined;
    children?: React.ReactNode;
};

/**
 * DetailFooterAreaProps 인터페이스는 상세화면의 하단 부분에 대한 속성을 정의합니다.
 **/
export interface DetailFooterAreaProps {
    menu_id: string;
    menuInfo: any[];
    menuExInfo?: any[];
    hideButton?: string[];
    onAction?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>, action: string, text?: string) => Promise<void> | void | undefined;
    children?: ReactNode | ReactNode[];
}

export interface InputFormProps {
    selectData?: Record<string, any>
    conditionData?: Record<string, any>
    menuInfo?: any[];
    typeInfo?: any[];
    onDataChange?: (data: Record<string, any>) => void;
    onRefresh?: () => void;
    children?: ReactNode | ReactNode[];
};

export interface TabFormProps {
    selectData?: Record<string, any>
    conditionData?: Record<string, any>
    formInfoProps?: FormInfoProps;
    dataSource?: any[];
    children?: ReactNode | ReactNode[];
};

export interface FormInfoProps {
    menuInfo?: any[];
    menuExInfo?: any[];
    gridInfo?: any[];
    columnInfo?: any[];
    columnJson?: any[];
    typeInfo?: any[];
}
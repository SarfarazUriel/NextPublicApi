//**********************************
// Page        : types Import/Export
// Creator     : Choi Sung il
//**********************************

import { ReactNode } from 'react';

/**
 * TypePopupProps 인터페이스는 유형코드 팝업의 속성을 정의합니다.
 **/
export interface PopupTypeProps {
    dataSource?: any;

    onSelect?: (data: useState<Record<string, any>>) => void;
    children?: React.ReactNode;
};

export interface PopupLangProps {
    columnName?: string;
    tableName: string;
    valueSet: Record<string, any>;
    menuInfo: any[];

    onSelect: (any) => void;
    children?: React.ReactNode;
};

export interface PopupExcelProps {
    menuInfo: any[];
    grid_id: number;
    gridHeight: number | string;
    hideButton?: string[];
    keyValue: string[];
    excelCheckUrl: string;
    excelSaveUrl: string;
    onClose?: any;

    children?: React.ReactNode;
};
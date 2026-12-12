//**********************************
// Page        : 데이터 관리 커스텀 훅
// Creator     : Choi Sung il
//**********************************

import { useState, useCallback } from 'react';

export function useDataInfo<T extends Record<string, any>>(initValue: T) {
    const [dataValue, setDataValue] = useState<T>(initValue);

    const handleValueChange = useCallback((key: keyof T, value: any) => {
        setDataValue(prev => ({
            ...prev,
            [key]: value,
        }));
    }, []);

    return [dataValue, setDataValue, handleValueChange] as const;
}
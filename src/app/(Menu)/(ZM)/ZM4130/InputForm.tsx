//**********************************
// Page        : 사업장정보
// Creator     : Lim
//**********************************

'use client';

//React & Next.js
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox } from '@/components';

//Hooks
import { useDataInfo } from '@/hooks';

//Types
import { InputFormProps } from '@/types';

export default function InputForm(props: InputFormProps) {
    const { selectData, onDataChange } = props;

    //Form Code & Path  
    const { t: glossary } = useTranslation("GLOSSARY");

    //데이터 초기값
    const initData = {
        READONLY: false,
        MENUID: null,
        GLSRCD: null,
    };

    //데이터 State
    const [tableData1, setTableData1, handleChange] = useDataInfo(initData);

    //그리드 선택값이 있을경우 detail에 매칭처리
    useEffect(() => {
        if (selectData && Object.keys(selectData).length != 0) {
            setTableData1({
                ...initData,
                ...selectData,
                READONLY: true,
            });
        }
        else {
            setTableData1({
                ...initData,
            });
        }
    }, [selectData]);


    //데이터 변경시 부모 컴포넌트에 알림
    useEffect(() => {
        if (onDataChange) {
            onDataChange(tableData1);
        }
    }, [tableData1, onDataChange]);

    return (
        <div className='Detail-contents'>
            <div className='tb_content tb100 tb110' style={{ display: "flex" }}>
                <table>
                    <colgroup>
                        <col style={{ width: "30%" }} />
                        <col style={{ width: "70%" }} />
                    </colgroup>
                    <tbody>
                        <tr>
                            <td className='tit key'>{glossary('MENUID')}<span>*</span></td>
                            <td><SXTextBox value={tableData1.MENUID} onValueChanged={(e) => handleChange('MENUID', e.value)} isValid={tableData1.MENUID != null} readOnly={tableData1.READONLY} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('GLSRCD')}<span>*</span></td>
                            <td><SXTextBox value={tableData1.GLSRCD} onValueChanged={(e) => handleChange('GLSRCD', e.value)} /></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}


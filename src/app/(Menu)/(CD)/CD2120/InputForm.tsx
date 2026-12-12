//**********************************
// Page        : 비가동정보
// Creator     : Lee su hwan
//**********************************

'use client';

//React & Next.js
import React, { useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXTextArea, SXHtmlEditor, SXCheckBox, SXSelectBox } from '@/components';

//Hooks
import { useDataInfo } from '@/hooks';

//Types
import { InputFormProps } from '@/types';

export default function InputForm(props: InputFormProps) {
    const { selectData, conditionData, menuInfo, typeInfo, children, onDataChange } = props;

    //Form Code & Path  
    const { t: glossary } = useTranslation("GLOSSARY");

    //데이터 초기값
    const initData = {
        READONLY: false,
        CORCD: null,
        NW_RSN_CD: null,
        NW_RSN_NM: null,
        USED_YN: 'Y',
        MAN_ENB_DSB_YN: 'Y',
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
                ...initData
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
        <div className='Detail-contents detail-wrapper'>
            <div className='tb_content tb100 tb110' style={{ display: "flex" }}>
                <table>
                    <colgroup>
                        <col style={{ width: "30%" }} />
                        <col style={{ width: "70%" }} />
                    </colgroup>
                    <tbody>
                        <tr>
                            <td colSpan={2} className="table-title">
                                <span>{menuInfo?.[0]?.MENUNM}</span>
                            </td>
                        </tr>
                        <tr>
                            <td className='tit key'>{glossary('NW_RSN_CD')}<span>*</span></td>
                            <td><SXTextBox value={tableData1.NW_RSN_CD} onValueChanged={(e) => handleChange('NW_RSN_CD', e.value)} isValid={tableData1.NW_RSN_CD != null} readOnly={tableData1.READONLY} /></td>
                        </tr>
                        <tr>
                            <td className='tit key'>{glossary('NW_RSN_NM')}<span>*</span></td>
                            <td><SXTextBox value={tableData1.NW_RSN_NM} onValueChanged={(e) => handleChange('NW_RSN_NM', e.value)} isValid={tableData1.NW_RSN_CD != null} readOnly={tableData1.READONLY} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('USED_YN')}</td>
                            <td><SXCheckBox value={tableData1.USED_YN == 'Y'} onValueChanged={(e) => handleChange('USED_YN', e.value ? 'Y' : 'N')} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('MAN_ENB_DSB_YN')}</td>
                            <td><SXCheckBox value={tableData1.MAN_ENB_DSB_YN == 'Y'} onValueChanged={(e) => handleChange('MAN_ENB_DSB_YN', e.value ? 'Y' : 'N')} /></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}


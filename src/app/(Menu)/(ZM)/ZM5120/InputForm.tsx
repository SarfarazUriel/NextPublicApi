//**********************************
// Page        : ROLE정보
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXTextArea, SXSelectBox, SXCheckBox } from '@/components';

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
        SYSCD: null,
        ROLECD: null,
        ROLENM: null,
        USE_FLAG: 'Y',
        REMARK: null,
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
                            <td className='tit key'>{glossary('SYSCD')}</td>
                            <td><SXSelectBox value={tableData1.SYSCD} onValueChanged={(e) => handleChange('SYSCD', e.value)} dataSource={typeInfo["SYSCD"]} isValid={tableData1.SYSCD != null} readOnly={tableData1.READONLY} /></td>
                        </tr>
                        <tr>
                            <td className='tit key'>{glossary('ROLECD')}<span>*</span></td>
                            <td><SXTextBox value={tableData1.ROLECD} onValueChanged={(e) => handleChange('ROLECD', e.value)} isValid={tableData1.ROLECD != null} readOnly={tableData1.READONLY} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('ROLENM')}</td>
                            <td><SXTextBox value={tableData1.ROLENM} onValueChanged={(e) => handleChange('ROLENM', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('USE_FLAG')}</td>
                            <td><SXCheckBox value={tableData1.USE_FLAG == 'Y'} onValueChanged={(e) => handleChange('USE_FLAG', e.value ? 'Y' : 'N')} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('REMARK')}</td>
                            <td><SXTextArea value={tableData1.REMARK} onValueChanged={(e) => handleChange('REMARK', e.value)} height='90' /></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}


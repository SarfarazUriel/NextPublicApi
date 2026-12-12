//**********************************
// Page        : 창고코드정보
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

//Zustand store
import { useAuthStore } from '@/store/authStore';

export default function InputForm(props: InputFormProps) {
    const { selectData, conditionData, menuInfo, typeInfo, children, onDataChange } = props;

    //Form Code & Path  
    const { t: glossary } = useTranslation("GLOSSARY");

    //데이터 초기값
    const initData = {
        READONLY: false,
        CORCD: null,
        BIZCD: conditionData.BIZCD,
        WAR_CD: null,
        WAR_NM: null,
        WAR_DIV: null,
        LOAD_ITEM: null,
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
                            <td className='tit key'>{glossary('BIZCD')}</td>
                            <td>
                                <SXSelectBox
                                    value={tableData1.BIZCD}
                                    onValueChanged={(e) => handleChange('BIZCD', e.value)}
                                    dataSource={typeInfo["BIZCD"]}
                                    readOnly={tableData1.READONLY == false ? useAuthStore.getState()?.userInfo?.[0]?.ADMIN_YN !== 'Y' : true}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className='tit key'>{glossary('WAR_CD')}<span>*</span></td>
                            <td><SXTextBox value={tableData1.WAR_CD} onValueChanged={(e) => handleChange('WAR_CD', e.value)} isValid={tableData1.WAR_CD != null} readOnly={tableData1.READONLY} /></td>
                        </tr>
                        <tr>
                            <td className='tit key'>{glossary('WAR_NM')}<span>*</span></td>
                            <td><SXTextBox value={tableData1.WAR_NM} onValueChanged={(e) => handleChange('WAR_NM', e.value)} isValid={tableData1.WAR_NM != null} readOnly={tableData1.READONLY} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('WAR_DIV')}</td>
                            <td>
                                <SXSelectBox
                                    value={tableData1.WAR_DIV}
                                    onValueChanged={(e) => handleChange('WAR_DIV', e.value)}
                                    dataSource={typeInfo["WRHS_TYP"]}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('LOAD_ITEM')}</td>
                            <td><SXTextBox value={tableData1.LOAD_ITEM} onValueChanged={(e) => handleChange('LOAD_ITEM', e.value)} /></td>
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


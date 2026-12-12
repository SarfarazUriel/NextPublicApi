//**********************************
// Page        : 유형코드 분류
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXTextArea, SXHtmlEditor, SXCheckBox, SXTextLangBox, SXTextLangArea } from '@/components';
import LangButton from '@/app/Common/Button/LangButton';

//Hooks
import { useDataInfo } from '@/hooks';

//Types
import { InputFormProps } from '@/types';

export default function InputForm(props: InputFormProps) {
    const { selectData, conditionData, menuInfo, typeInfo, children, onRefresh, onDataChange } = props;

    //Form Code & Path  
    const { t: glossary } = useTranslation("GLOSSARY");

    //데이터 초기값
    const initData = {
        READONLY: false,
        CLASSID: null,
        CLASSNM: null,
        LOCK_YN: 'N',
        USE_YN: 'Y',
        REMARK: null,
    };

    //데이터 State
    const [tableData1, setTableData1, handleChange] = useDataInfo(initData);

    //다국어 공통 props
    const LangProps1 = {
        tableName: "ZM0411",    //다국어 타겟 테이블 
        valueSet: tableData1,
        menuInfo: menuInfo,
    };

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

    //다국어 버튼
    const handleLangButton = (updatedFields: Record<string, any>) => {
        setTableData1(prevData => ({
            ...prevData,
            ...updatedFields,
        }));

        handleLangSave();
    };

    //다국어 저장후 리프래시
    const handleLangSave = () => {
        if (onRefresh) {
            onRefresh();
        }
    };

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
                                <LangButton {...LangProps1}
                                    onSelect={handleLangButton}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className='tit key'>{glossary('CLASSID')}<span>*</span></td>
                            <td><SXTextBox value={tableData1.CLASSID} onValueChanged={(e) => handleChange('CLASSID', e.value)} isValid={tableData1.CLASSID != null} readOnly={tableData1.READONLY} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('CLASSNM')}</td>
                            <td>
                                <SXTextLangBox {...LangProps1}
                                    name={"CLASSNM"}
                                    value={tableData1.CLASSNM}
                                    onValueChanged={(e) => handleChange('CLASSNM', e.value)}
                                    onSelect={(value) => {
                                        handleChange('CLASSNM', value);
                                        handleLangSave();
                                    }}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('LOCK_YN')}</td>
                            <td><SXCheckBox value={tableData1.LOCK_YN == 'Y'} onValueChanged={(e) => handleChange('LOCK_YN', e.value ? 'Y' : 'N')} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('USE_YN')}</td>
                            <td><SXCheckBox value={tableData1.USE_YN == 'Y'} onValueChanged={(e) => handleChange('USE_YN', e.value ? 'Y' : 'N')} /></td>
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


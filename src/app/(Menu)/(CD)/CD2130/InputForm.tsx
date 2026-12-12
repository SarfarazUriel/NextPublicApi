//**********************************
// Page        : 불량코드정보
// Creator     : Kwon Ga ryeong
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
        NGCD: "",
        NG_NAME: "",
        USED_YN: "Y",
        REMARK: "",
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
                            <td className='tit key'>{glossary('NGCD')}<span>*</span></td>
                            <td>
                                <SXTextBox
                                    value={tableData1.NGCD}
                                    onValueChanged={(e) => handleChange('NGCD', e.value)}
                                    isValid={tableData1.NGCD !== ""}
                                    readOnly={tableData1.READONLY}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className='tit key'>{glossary('NG_NAME')}<span>*</span></td>
                            <td>
                                <SXTextBox
                                    value={tableData1.NG_NAME}
                                    onValueChanged={(e) => handleChange('NG_NAME', e.value)}
                                    isValid={tableData1.NG_NAME !== ""}
                                    readOnly={tableData1.READONLY}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('USED_YN')}</td>
                            <td>
                                <SXCheckBox
                                    value={tableData1.USED_YN === "Y"}
                                    onValueChanged={(e) =>
                                        handleChange('USED_YN', e.value ? 'Y' : 'N')
                                    }
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('REMARK')}</td>
                            <td>
                                <SXTextArea
                                    value={tableData1.REMARK}
                                    onValueChanged={(e) => handleChange('REMARK', e.value)}
                                    height='60'
                                />
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
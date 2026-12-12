//**********************************
// Page        : 법인정보
// Creator     : Lim
//**********************************

'use client';

//React & Next.js
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXTextArea, SXCheckBox, SXSelectBox, SXTextLangBox, SXTextLangArea } from '@/components';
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
        CORCD: null,
        CORNM: null,
        CORNO: null,
        BIZNO: null,
        BIZTYPE: null,
        BIZCOND: null,
        REPNM: null,
        TELNO: null,
        FAXNO: null,
        ADDRESS: null,
        NATIONCD: null,
        BASE_CURRCD: null,
        BASE_LANGCD: null,
        USE_YN: "Y",
        REMARK: null,
    };

    //데이터 State
    const [tableData1, setTableData1, handleChange] = useDataInfo(initData);

    //다국어 공통 props
    const LangProps1 = {
        tableName: "ZM0021",    //다국어 타겟 테이블 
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
                            <td className='tit key'>{glossary('CORCD')}<span>*</span></td>
                            <td><SXTextBox value={tableData1.CORCD} onValueChanged={(e) => handleChange('CORCD', e.value)} isValid={tableData1.CORCD != null} readOnly={tableData1.READONLY} /></td>
                        </tr>
                        <tr>
                            <td className='tit key'>{glossary('CORNM')}<span>*</span></td>
                            <td>
                                <SXTextLangBox {...LangProps1}
                                    name={"CORNM"}
                                    value={tableData1.CORNM}
                                    onValueChanged={(e) => handleChange('CORNM', e.value)}
                                    onSelect={(value) => {
                                        handleChange('CORNM', value);
                                        handleLangSave();
                                    }}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('CORNO')}</td>
                            <td><SXTextBox value={tableData1.CORNO} onValueChanged={(e) => handleChange('CORNO', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('BIZNO')}</td>
                            <td><SXTextBox value={tableData1.BIZNO} onValueChanged={(e) => handleChange('BIZNO', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('BIZTYPE')}</td>
                            <td>
                                <SXTextLangBox {...LangProps1}
                                    name={"BIZTYPE"}
                                    value={tableData1.BIZTYPE}
                                    onValueChanged={(e) => handleChange('BIZTYPE', e.value)}
                                    onSelect={(value) => {
                                        handleChange('BIZTYPE', value);
                                        handleLangSave();
                                    }}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('BIZCOND')}</td>
                            <td>
                                <SXTextLangBox {...LangProps1}
                                    name={"BIZCOND"}
                                    value={tableData1.BIZCOND}
                                    onValueChanged={(e) => handleChange('BIZCOND', e.value)}
                                    onSelect={(value) => {
                                        handleChange('BIZCOND', value);
                                        handleLangSave();
                                    }}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('REPNM')}</td>
                            <td>
                                <SXTextLangBox {...LangProps1}
                                    name={"REPNM"}
                                    value={tableData1.REPNM}
                                    onValueChanged={(e) => handleChange('REPNM', e.value)}
                                    onSelect={(value) => {
                                        handleChange('REPNM', value);
                                        handleLangSave();
                                    }}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('TELNO')}</td>
                            <td><SXTextBox value={tableData1.TELNO} onValueChanged={(e) => handleChange('TELNO', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('FAXNO')}</td>
                            <td><SXTextBox value={tableData1.FAXNO} onValueChanged={(e) => handleChange('FAXNO', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('ADDRESS')}</td>
                            <td>
                                <SXTextLangArea {...LangProps1}
                                    name={"ADDRESS"}
                                    value={tableData1.ADDRESS}
                                    onValueChanged={(e) => handleChange('ADDRESS', e.value)}
                                    height='60'
                                    onSelect={(value) => {
                                        handleChange('ADDRESS', value);
                                        handleLangSave();
                                    }}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('NATIONCD')}</td>
                            <td><SXSelectBox value={tableData1.NATIONCD} onValueChanged={(e) => handleChange('NATIONCD', e.value)} dataSource={typeInfo["NATIONCD"]} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('BASE_CURRCD')}</td>
                            <td><SXSelectBox value={tableData1.BASE_CURRCD} onValueChanged={(e) => handleChange('BASE_CURRCD', e.value)} dataSource={typeInfo["COINCD"]} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('BASE_LANGCD')}</td>
                            <td><SXSelectBox value={tableData1.BASE_LANGCD} onValueChanged={(e) => handleChange('BASE_LANGCD', e.value)} dataSource={typeInfo["LANGCD"]} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('USE_YN')}</td>
                            <td><SXCheckBox value={tableData1.USE_YN == 'Y'} onValueChanged={(e) => handleChange('USE_YN', e.value ? 'Y' : 'N')} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('REMARK')}</td>
                            <td colSpan={3}><SXTextArea value={tableData1.REMARK} onValueChanged={(e) => handleChange('REMARK', e.value)} height='75' /></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}


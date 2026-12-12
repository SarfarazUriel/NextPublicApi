//**********************************
// Page        : 유형코드
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXTextArea, SXNumberBox, SXCheckBox, SXTextLangBox, SXTextLangArea } from '@/components';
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
        TYPECD: null,
        TYPENM: null,
        GROUPCD: null,
        DEFAULT_YN: 'N',
        SORT_ORDER: 999,
        USE_YN: 'Y',
        NUM_VALUE: null,
        STR_VALUE: null,
        OPTNUM_VAL1: null,
        OPTNUM_VAL2: null,
        OPTNUM_VAL3: null,
        OPTNUM_VAL4: null,
        OPTNUM_VAL5: null,
        OPTSTR_VAL1: null,
        OPTSTR_VAL2: null,
        OPTSTR_VAL3: null,
        OPTSTR_VAL4: null,
        OPTSTR_VAL5: null,
        REMARK: null,
    };

    //데이터 State
    const [tableData1, setTableData1, handleChange] = useDataInfo(initData);

    //다국어 공통 props
    const LangProps1 = {
        tableName: "ZM0421",    //다국어 타겟 테이블 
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
                        <col style={{ width: "25%" }} />
                        <col style={{ width: "25%" }} />
                        <col style={{ width: "25%" }} />
                        <col style={{ width: "25%" }} />
                    </colgroup>
                    <tbody>
                        <tr>
                            <td colSpan={4} className="table-title">
                                {menuInfo?.[0]?.MENUNM}
                                <LangButton {...LangProps1}
                                    onSelect={handleLangButton}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className='tit key'>{glossary('CLASSID')}<span>*</span></td>
                            <td><SXTextBox value={tableData1.CLASSID} onValueChanged={(e) => handleChange('CLASSID', e.value)} isValid={tableData1.CLASSID != null} readOnly={tableData1.READONLY} /></td>

                            <td className='tit key'>{glossary('TYPECD')}<span>*</span></td>
                            <td><SXTextBox value={tableData1.TYPECD} onValueChanged={(e) => handleChange('TYPECD', e.value)} isValid={tableData1.TYPECD != null} readOnly={tableData1.READONLY} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('TYPENM')}</td>
                            <td colSpan={3}>
                                <SXTextLangBox {...LangProps1}
                                    name={"TYPENM"}
                                    value={tableData1.TYPENM}
                                    onValueChanged={(e) => handleChange('TYPENM', e.value)}
                                    onSelect={(value) => {
                                        handleChange('TYPENM', value);
                                        handleLangSave();
                                    }}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('GROUPCD')}</td>
                            <td><SXTextBox value={tableData1.GROUPCD} onValueChanged={(e) => handleChange('GROUPCD', e.value)} /></td>

                            <td className='tit'>{glossary('DEFAULT_YN')}</td>
                            <td><SXCheckBox value={tableData1.DEFAULT_YN == 'Y'} onValueChanged={(e) => handleChange('DEFAULT_YN', e.value ? 'Y' : 'N')} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('SORT_ORDER')}</td>
                            <td><SXNumberBox value={tableData1.SORT_ORDER} onValueChanged={(e) => handleChange('SORT_ORDER', e.value)} /></td>

                            <td className='tit'>{glossary('USE_YN')}</td>
                            <td><SXCheckBox value={tableData1.USE_YN == 'Y'} onValueChanged={(e) => handleChange('USE_YN', e.value ? 'Y' : 'N')} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('NUM_VALUE')}</td>
                            <td><SXNumberBox value={tableData1.NUM_VALUE} onValueChanged={(e) => handleChange('NUM_VALUE', e.value)} /></td>

                            <td className='tit'>{glossary('STR_VALUE')}</td>
                            <td><SXTextBox value={tableData1.STR_VALUE} onValueChanged={(e) => handleChange('STR_VALUE', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('OPTNUM_VAL1')}</td>
                            <td><SXNumberBox value={tableData1.OPTNUM_VAL1} onValueChanged={(e) => handleChange('OPTNUM_VAL1', e.value)} /></td>

                            <td className='tit'>{glossary('OPTSTR_VAL1')}</td>
                            <td><SXTextBox value={tableData1.OPTSTR_VAL1} onValueChanged={(e) => handleChange('OPTSTR_VAL1', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('OPTNUM_VAL2')}</td>
                            <td><SXNumberBox value={tableData1.OPTNUM_VAL2} onValueChanged={(e) => handleChange('OPTNUM_VAL2', e.value)} /></td>

                            <td className='tit'>{glossary('OPTSTR_VAL2')}</td>
                            <td><SXTextBox value={tableData1.OPTSTR_VAL2} onValueChanged={(e) => handleChange('OPTSTR_VAL2', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('OPTNUM_VAL3')}</td>
                            <td><SXNumberBox value={tableData1.OPTNUM_VAL3} onValueChanged={(e) => handleChange('OPTNUM_VAL3', e.value)} /></td>

                            <td className='tit'>{glossary('OPTSTR_VAL3')}</td>
                            <td><SXTextBox value={tableData1.OPTSTR_VAL3} onValueChanged={(e) => handleChange('OPTSTR_VAL3', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('OPTNUM_VAL4')}</td>
                            <td><SXNumberBox value={tableData1.OPTNUM_VAL4} onValueChanged={(e) => handleChange('OPTNUM_VAL4', e.value)} /></td>

                            <td className='tit'>{glossary('OPTSTR_VAL4')}</td>
                            <td><SXTextBox value={tableData1.OPTSTR_VAL4} onValueChanged={(e) => handleChange('OPTSTR_VAL4', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('OPTNUM_VAL5')}</td>
                            <td><SXNumberBox value={tableData1.OPTNUM_VAL5} onValueChanged={(e) => handleChange('OPTNUM_VAL5', e.value)} /></td>

                            <td className='tit'>{glossary('OPTSTR_VAL5')}</td>
                            <td><SXTextBox value={tableData1.OPTSTR_VAL5} onValueChanged={(e) => handleChange('OPTSTR_VAL5', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('REMARK')}</td>
                            <td colSpan={3}><SXTextBox value={tableData1.REMARK} onValueChanged={(e) => handleChange('REMARK', e.value)} /></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}


//**********************************
// Page        : 그리드정보
// Creator     : Lim
//**********************************

'use client';

//React & Next.js
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXTextArea, SXCheckBox, SXSelectBox, SXNumberBox, SXDateBox } from '@/components';

//Hooks
import { useDataInfo } from '@/hooks';

//Types
import { InputFormProps } from '@/types';

export default function InputForm(props: InputFormProps) {
    const { selectData, typeInfo, onDataChange } = props;

    //Form Code & Path  
    const { t: glossary } = useTranslation("GLOSSARY");

    //데이터 초기값
    const initData = {
        READONLY: false,
        MENUID: null,
        GRIDID: null,
        HEAD_LINE_CNT: 0,
        USE_YN: 'Y',
        FILTER_YN: 'Y',
        GLOBAL_FILTER_YN: 'N',
        PAGING_YN: 'N',
        SELECTION_MODE: null,
        BATCH_EDIT_YN: 'N',
        SIZE_UNIT: null,
        USE_ROWADD_YN: 'N',
        USE_ROWUPD_YN: 'N',
        USE_ROWDEL_YN: 'N',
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
                        <col style={{ width: "20%" }} />
                        <col style={{ width: "30%" }} />
                        <col style={{ width: "20%" }} />
                        <col style={{ width: "30%" }} />
                    </colgroup>
                    <tbody>
                        <tr>
                            <td className='tit key'>{glossary('MENUID')}<span>*</span></td>
                            <td><SXTextBox value={tableData1.MENUID} onValueChanged={(e) => handleChange('MENUID', e.value)} isValid={tableData1.MENUID != null} readOnly={tableData1.READONLY} /></td>

                            <td className='tit key'>{glossary('GRIDID')}<span>*</span></td>
                            <td><SXTextBox value={tableData1.GRIDID} onValueChanged={(e) => handleChange('GRIDID', e.value)} isValid={tableData1.GRIDID != null} readOnly={tableData1.READONLY} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('HEAD_LINE_CNT')}</td>
                            <td><SXNumberBox value={tableData1.HEAD_LINE_CNT} onValueChanged={(e) => handleChange('HEAD_LINE_CNT', e.value)} /></td>

                            <td className='tit'>{glossary('USE_YN')}</td>
                            <td><SXCheckBox value={tableData1.USE_YN == 'Y'} onValueChanged={(e) => handleChange('USE_YN', e.value ? 'Y' : 'N')} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('FILTER_YN')}</td>
                            <td><SXCheckBox value={tableData1.FILTER_YN == 'Y'} onValueChanged={(e) => handleChange('FILTER_YN', e.value ? 'Y' : 'N')} /></td>

                            <td className='tit'>{glossary('GLOBAL_FILTER_YN')}</td>
                            <td><SXCheckBox value={tableData1.GLOBAL_FILTER_YN == 'Y'} onValueChanged={(e) => handleChange('GLOBAL_FILTER_YN', e.value ? 'Y' : 'N')} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('PAGING_YN')}</td>
                            <td><SXCheckBox value={tableData1.PAGING_YN == 'Y'} onValueChanged={(e) => handleChange('PAGING_YN', e.value ? 'Y' : 'N')} /></td>

                            <td className='tit'>{glossary('SELECTION_MODE')}</td>
                            <td><SXSelectBox value={tableData1.SELECTION_MODE} onValueChanged={(e) => handleChange('SELECTION_MODE', e.value)} dataSource={typeInfo["SELECTION_MODE"]} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('BATCH_EDIT_YN')}</td>
                            <td><SXCheckBox value={tableData1.BATCH_EDIT_YN == 'Y'} onValueChanged={(e) => handleChange('BATCH_EDIT_YN', e.value ? 'Y' : 'N')} /></td>

                            <td className='tit'>{glossary('SIZE_UNIT')}</td>
                            <td><SXSelectBox value={tableData1.SIZE_UNIT} onValueChanged={(e) => handleChange('SIZE_UNIT', e.value)} dataSource={typeInfo["SIZE_UNIT"]} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('USE_ROWADD_YN')}</td>
                            <td><SXCheckBox value={tableData1.USE_ROWADD_YN == 'Y'} onValueChanged={(e) => handleChange('USE_ROWADD_YN', e.value ? 'Y' : 'N')} /></td>

                            <td className='tit'>{glossary('USE_ROWUPD_YN')}</td>
                            <td><SXCheckBox value={tableData1.USE_ROWUPD_YN == 'Y'} onValueChanged={(e) => handleChange('USE_ROWUPD_YN', e.value ? 'Y' : 'N')} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('USE_ROWDEL_YN')}</td>
                            <td><SXCheckBox value={tableData1.USE_ROWDEL_YN == 'Y'} onValueChanged={(e) => handleChange('USE_ROWDEL_YN', e.value ? 'Y' : 'N')} /></td>
                            <td colSpan={2}></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('REMARK')}</td>
                            <td colSpan={3}><SXTextArea value={tableData1.REMARK} onValueChanged={(e) => handleChange('REMARK', e.value)} height='60' /></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}


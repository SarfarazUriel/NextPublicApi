//**********************************
// Page        : 법인정보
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
    const { selectData, conditionData, menuInfo, typeInfo, children, onDataChange } = props;

    //Form Code & Path  
    const { t: glossary } = useTranslation("GLOSSARY");

    //데이터 초기값
    const initData = {
        READONLY: false,
        SYSCD: null,
        MENUID: null,
        UPR_MENUID: null,
        MENU_GLSRCD: null,
        MENU_TYPE: null,
        MENU_SHOW_YN: 'Y',
        MENU_USE_YN: 'Y',
        MOBILE_USE_YN: 'N',
        MENU_CLASS: null,
        MENU_PATH: null,
        MENU_ICON_L: null,
        MENU_ICON_S: null,
        MENU_SORT_ORDER: null,
        EXTRA_PARAM: null,
        USE_SER_YN: 'N',
        USE_NEW_YN: 'N',
        USE_SAVE_YN: 'N',
        USE_DEL_YN: 'N',
        USE_UP_YN: 'N',
        USE_DOWN_YN: 'N',
        USE_PROC_YN: 'N',
        USE_PRT_YN: 'N',
        APP_BEG_DATE: null,
        APP_END_DATE: null,
        DEV_MANAGER: null,
        REMARK: null,
        OLD_MENU_SEQ: null,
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
                SYSCD: conditionData.SYSCD || ''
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
        <div className='Detail-contents' style={{ marginTop: '7px' }}>
            <div className='tb_content tb100 tb110' style={{ display: "flex" }}>
                <table>
                    <colgroup>
                        <col style={{ width: "20%" }} />
                        <col style={{ width: "30%" }} />
                        <col style={{ width: "20%" }} />
                        <col style={{ width: "30%" }} />
                    </colgroup>
                    <tbody>
                        <tr style={{ display: 'none' }}>
                            <td className='tit key'>{glossary('SYSCD')}<span>*</span></td>
                            <td><SXTextBox value={tableData1.SYSCD} onValueChanged={(e) => handleChange('SYSCD', e.value)} readOnly={true} /></td>
                        </tr>
                        <tr>
                            <td className='tit key'>{glossary('MENUID')}<span>*</span></td>
                            <td><SXTextBox
                                value={tableData1.MENUID}
                                onValueChanged={(e) => {
                                    handleChange('MENUID', e.value)

                                    const menuid = e.value;
                                    if (menuid && menuid.length >= 2) {
                                        const newMenuClass = menuid;
                                        const newMenuPath = '/(' + menuid.substring(0, 2) + ')/' + menuid;

                                        setTableData1(prevData => ({
                                            ...prevData,
                                            MENU_CLASS: newMenuClass,
                                            MENU_PATH: newMenuPath
                                        }));
                                    }
                                }}
                                isValid={tableData1.MENUID != null}
                                readOnly={tableData1.READONLY}
                            /></td>

                            <td className='tit'>{glossary('UPR_MENUID')}</td>
                            <td><SXTextBox value={tableData1.UPR_MENUID} onValueChanged={(e) => handleChange('UPR_MENUID', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('MENU_GLSRCD')}</td>
                            <td><SXTextBox value={tableData1.MENU_GLSRCD} onValueChanged={(e) => handleChange('MENU_GLSRCD', e.value)} /></td>

                            <td className='tit key'>{glossary('MENU_TYPE')}<span>*</span></td>
                            <td><SXSelectBox value={tableData1.MENU_TYPE} onValueChanged={(e) => handleChange('MENU_TYPE', e.value)} dataSource={typeInfo["MENU_TYPE"]} isValid={tableData1.MENU_TYPE != null} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('MENU_SHOW_YN')}</td>
                            <td><SXCheckBox value={tableData1.MENU_SHOW_YN == 'Y'} onValueChanged={(e) => handleChange('MENU_SHOW_YN', e.value ? 'Y' : 'N')} /></td>

                            <td className='tit'>{glossary('MENU_USE_YN')}</td>
                            <td><SXCheckBox value={tableData1.MENU_USE_YN == 'Y'} onValueChanged={(e) => handleChange('MENU_USE_YN', e.value ? 'Y' : 'N')} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('MOBILE_USE_YN')}</td>
                            <td><SXCheckBox value={tableData1.MOBILE_USE_YN == 'Y'} onValueChanged={(e) => handleChange('MOBILE_USE_YN', e.value ? 'Y' : 'N')} /></td>

                            <td className='tit'>{glossary('DEV_MANAGER')}</td>
                            <td><SXTextBox value={tableData1.DEV_MANAGER} onValueChanged={(e) => handleChange('DEV_MANAGER', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('MENU_CLASS')}</td>
                            <td><SXTextBox value={tableData1.MENU_CLASS} onValueChanged={(e) => handleChange('MENU_CLASS', e.value)} /></td>

                            <td className='tit'>{glossary('MENU_PATH')}</td>
                            <td><SXTextBox value={tableData1.MENU_PATH} onValueChanged={(e) => handleChange('MENU_PATH', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('MENU_ICON_L')}</td>
                            <td><SXTextBox value={tableData1.MENU_ICON_L} onValueChanged={(e) => handleChange('MENU_ICON_L', e.value)} /></td>

                            <td className='tit'>{glossary('MENU_ICON_S')}</td>
                            <td><SXTextBox value={tableData1.MENU_ICON_S} onValueChanged={(e) => handleChange('MENU_ICON_S', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('MENU_SORT_ORDER')}</td>
                            <td><SXNumberBox value={tableData1.MENU_SORT_ORDER} onValueChanged={(e) => handleChange('MENU_SORT_ORDER', e.value)} /></td>

                            <td className='tit'>{glossary('EXTRA_PARAM')}</td>
                            <td><SXTextBox value={tableData1.EXTRA_PARAM} onValueChanged={(e) => handleChange('EXTRA_PARAM', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('USE_SER_YN')}</td>
                            <td><SXCheckBox value={tableData1.USE_SER_YN == 'Y'} onValueChanged={(e) => handleChange('USE_SER_YN', e.value ? 'Y' : 'N')} /></td>

                            <td className='tit'>{glossary('USE_NEW_YN')}</td>
                            <td><SXCheckBox value={tableData1.USE_NEW_YN == 'Y'} onValueChanged={(e) => handleChange('USE_NEW_YN', e.value ? 'Y' : 'N')} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('USE_SAVE_YN')}</td>
                            <td><SXCheckBox value={tableData1.USE_SAVE_YN == 'Y'} onValueChanged={(e) => handleChange('USE_SAVE_YN', e.value ? 'Y' : 'N')} /></td>

                            <td className='tit'>{glossary('USE_DEL_YN')}</td>
                            <td><SXCheckBox value={tableData1.USE_DEL_YN == 'Y'} onValueChanged={(e) => handleChange('USE_DEL_YN', e.value ? 'Y' : 'N')} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('USE_UP_YN')}</td>
                            <td><SXCheckBox value={tableData1.USE_UP_YN == 'Y'} onValueChanged={(e) => handleChange('USE_UP_YN', e.value ? 'Y' : 'N')} /></td>

                            <td className='tit'>{glossary('USE_DOWN_YN')}</td>
                            <td><SXCheckBox value={tableData1.USE_DOWN_YN == 'Y'} onValueChanged={(e) => handleChange('USE_DOWN_YN', e.value ? 'Y' : 'N')} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('USE_PROC_YN')}</td>
                            <td><SXCheckBox value={tableData1.USE_PROC_YN == 'Y'} onValueChanged={(e) => handleChange('USE_PROC_YN', e.value ? 'Y' : 'N')} /></td>

                            <td className='tit'>{glossary('USE_PRT_YN')}</td>
                            <td><SXCheckBox value={tableData1.USE_PRT_YN == 'Y'} onValueChanged={(e) => handleChange('USE_PRT_YN', e.value ? 'Y' : 'N')} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('APP_BEG_DATE')}</td>
                            <td><SXDateBox value={tableData1.APP_BEG_DATE} onValueChanged={(e) => handleChange('APP_BEG_DATE', e.value)} /></td>

                            <td className='tit'>{glossary('APP_END_DATE')}</td>
                            <td><SXDateBox value={tableData1.APP_END_DATE} onValueChanged={(e) => handleChange('APP_END_DATE', e.value)} /></td>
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


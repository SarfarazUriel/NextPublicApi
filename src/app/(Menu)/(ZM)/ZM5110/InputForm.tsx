//**********************************
// Page        : 사용자정보
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useEffect, useRef, useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXTextArea, SXNumberBox, SXCheckBox, SXDateBox, SXSearchBox, SXSelectBox } from '@/components';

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
        USERID: null,
        USERPWD: null,
        USERNM: null,
        USER_DIV: null,
        USER_EXPI_DATE: null,
        PWD_CHG_DATE: null,
        PWD_EXPI_DATE: null,
        PWD_CLEAR_YN: 'N',
        PWD_ERR_CNT: null,
        CORCD: null,
        BIZCD: null,
        DEPTCD: null,
        DEPTNM: null,
        EMPNO: null,
        EMPNM: null,
        VENDCD: null,
        CUSTCD: null,
        TELNO: null,
        MOBILENO: null,
        EMAIL_ADDR: null,
        PRIV_EMAIL_ADDR: null,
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

    const jsonFilter_BIZCD = useMemo(() => {
        return [{ BIZCD: tableData1.BIZCD }];
    }, [tableData1.BIZCD]);

    return (
        <div className='Detail-contents detail-wrapper'>
            <div className='tb_content tb100 tb110' style={{ display: "flex", width: "1150px" }}>
                <table className='detail-table'>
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
                            </td>
                        </tr>
                        <tr>
                            <td className='tit key'>{glossary('USERID')}<span>*</span></td>
                            <td><SXTextBox value={tableData1.USERID} onValueChanged={(e) => handleChange('USERID', e.value)} isValid={tableData1.USERID != null} readOnly={tableData1.READONLY} /></td>

                            <td className='tit'>{glossary('USERNM')}</td>
                            <td><SXTextBox value={tableData1.USERNM} onValueChanged={(e) => handleChange('USERNM', e.value)} /></td>
                        </tr>
                        <tr style={{ display: "none" }}>
                            <td className='tit key'>{glossary('USERPWD')}<span>*</span></td>
                            <td colSpan={3}><SXTextBox value={tableData1.USERPWD} onValueChanged={(e) => handleChange('USERPWD', e.value)} isValid={tableData1.USERPWD != null} readOnly={tableData1.READONLY} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('USER_DIV')}</td>
                            <td><SXTextBox value={tableData1.USER_DIV} onValueChanged={(e) => handleChange('USER_DIV', e.value)} /></td>

                            <td className='tit'>{glossary('USER_EXPI_DATE')}</td>
                            <td><SXDateBox value={tableData1.USER_EXPI_DATE} onValueChanged={(e) => handleChange('USER_EXPI_DATE', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('PWD_CHG_DATE')}</td>
                            <td><SXDateBox value={tableData1.PWD_CHG_DATE} onValueChanged={(e) => handleChange('PWD_CHG_DATE', e.value)} /></td>

                            <td className='tit'>{glossary('PWD_EXPI_DATE')}</td>
                            <td><SXDateBox value={tableData1.PWD_EXPI_DATE} onValueChanged={(e) => handleChange('PWD_EXPI_DATE', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('PWD_CLEAR_YN')}</td>
                            <td><SXCheckBox value={tableData1.PWD_CLEAR_YN == 'Y'} onValueChanged={(e) => handleChange('PWD_CLEAR_YN', e.value ? 'Y' : 'N')} /></td>

                            <td className='tit'>{glossary('PWD_ERR_CNT')}</td>
                            <td><SXNumberBox value={tableData1.PWD_ERR_CNT} onValueChanged={(e) => handleChange('PWD_ERR_CNT', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('TELNO')}</td>
                            <td colSpan={3}><SXTextBox value={tableData1.TELNO} onValueChanged={(e) => handleChange('TELNO', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('MOBILENO')}</td>
                            <td colSpan={3}><SXTextBox value={tableData1.MOBILENO} onValueChanged={(e) => handleChange('MOBILENO', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('PRIV_EMAIL_ADDR')}</td>
                            <td colSpan={3}><SXTextBox value={tableData1.PRIV_EMAIL_ADDR} onValueChanged={(e) => handleChange('PRIV_EMAIL_ADDR', e.value)} /></td>
                        </tr>
                    </tbody>
                </table>

                <table className='detail-table'>
                    <colgroup>
                        <col style={{ width: "25%" }} />
                        <col style={{ width: "25%" }} />
                        <col style={{ width: "25%" }} />
                        <col style={{ width: "25%" }} />
                    </colgroup>
                    <tbody>
                        <tr>
                            <td colSpan={4} className="table-title dk" style={{ borderLeft: '1px solid #eeefef' }}>&nbsp;</td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('CORCD')}</td>
                            <td colSpan={3}><SXSelectBox value={tableData1.CORCD} onValueChanged={(e) => handleChange('CORCD', e.value)} dataSource={typeInfo["CORCD"]} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('BIZCD')}</td>
                            <td colSpan={3}>
                                <SXSelectBox
                                    value={tableData1.BIZCD}
                                    onValueChanged={(e) => {
                                        setTableData1(prev => ({
                                            ...prev,
                                            'BIZCD': e.value,
                                            'DEPTCD': null,
                                            'DEPTNM': null,
                                        }));
                                    }}
                                    dataSource={typeInfo["BIZCD"]}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('DEPTCD')}</td>
                            <td colSpan={3}>
                                <SXSearchBox
                                    typeValue={'DEPTCD'}
                                    value1={tableData1.DEPTCD}
                                    value2={tableData1.DEPTNM}
                                    onValueChanged1={(e) => handleChange('DEPTCD', e.value)}
                                    onValueChanged2={(e) => handleChange('DEPTNM', e.value)}
                                    onSelect={(data) => {
                                        handleChange('DEPTCD', data.TYPECD);
                                        handleChange('DEPTNM', data.TYPENM);
                                    }}
                                    jsonfilter={jsonFilter_BIZCD}
                                />
                            </td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('EMPNO')}</td>
                            <td><SXTextBox value={tableData1.EMPNO} onValueChanged={(e) => handleChange('EMPNO', e.value)} /></td>

                            <td className='tit'>{glossary('EMPNM')}</td>
                            <td><SXTextBox value={tableData1.EMPNM} onValueChanged={(e) => handleChange('EMPNM', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('VENDCD')}</td>
                            <td><SXTextBox value={tableData1.VENDCD} onValueChanged={(e) => handleChange('VENDCD', e.value)} /></td>

                            <td className='tit'>{glossary('CUSTCD')}</td>
                            <td><SXTextBox value={tableData1.CUSTCD} onValueChanged={(e) => handleChange('CUSTCD', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('EMAIL_ADDR')}</td>
                            <td colSpan={3}><SXTextBox value={tableData1.EMAIL_ADDR} onValueChanged={(e) => handleChange('EMAIL_ADDR', e.value)} /></td>
                        </tr>
                        <tr>
                            <td className='tit'>{glossary('REMARK')}</td>
                            <td colSpan={3}><SXTextBox value={tableData1.REMARK} onValueChanged={(e) => handleChange('REMARK', e.value)} /></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div >
    );
}


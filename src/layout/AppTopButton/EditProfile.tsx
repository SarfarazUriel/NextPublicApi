//**********************************
// Page        : 사용자정보
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXNumberBox, SXCheckBox, SXDateBox } from '@/components';

//Hooks
import { useDataInfo } from '@/hooks';

//Utils 
import { showToast, postApi } from '@/utils';

//Types
import { ProfileProps } from '@/types';

//Zustand store
import { useAuthStore } from '@/store/authStore';

export default function EditProfile(props: ProfileProps) {
    const { onClose } = props;

    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    const { userInfo } = useAuthStore();

    //데이터 State
    const [tableData, setTableData, handleChange] = useDataInfo({
        READONLY: false,
        USERID: '',
        USERPWD: '',
        USERNM: '',
        USER_DIV: '',
        USER_EXPI_DATE: '',
        PWD_CHG_DATE: '',
        PWD_EXPI_DATE: '',
        PWD_CLEAR_YN: '',
        PWD_ERR_CNT: null,
        CORCD: '',
        BIZCD: '',
        DEPTCD: '',
        DEPTNM: '',
        EMPNO: '',
        EMPNM: '',
        VENDCD: '',
        CUSTCD: '',
        TELNO: '',
        MOBILENO: '',
        EMAIL_ADDR: '',
        PRIV_EMAIL_ADDR: '',
        REMARK: ''
    });

    useEffect(() => {
        if (userInfo) {
            setTableData((prevTableData: typeof tableData) => {
                const newTableData: any = {};
                Object.keys(prevTableData).forEach((key) => {
                    newTableData[key] = userInfo[0][key] ?? '';
                });

                newTableData["READONLY"] = (userInfo.length != 0);

                return newTableData;
            });
        }
    }, [userInfo, setTableData]);

    //#region 버튼 이벤트
    const handleSaveProfileClick = async () => {
        try {
            const response = await postApi('/api/ZMSERVICE_PUT_PROFILE', tableData);

            if (response.ErrorCode === 0) {
                showToast(message(response.ErrorMsg), 'success', 3000);
                onClose();
            }
            else {
                showToast(response.ErrorMsg, 'error', 3000);
            }
        }
        catch (ex) {
            showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
        }
    };
    //#endregion

    return (
        <div className='Detail-contents'>
            <form>
                <div className='tb_content tb100' style={{ display: "flex" }}>
                    <table>
                        <colgroup>
                            <col style={{ width: "30%" }} />
                            <col style={{ width: "70%" }} />
                        </colgroup>
                        <tbody>
                            <tr>
                                <td className='tit'>{glossary('USERID')}</td>
                                <td><SXTextBox value={tableData.USERID} onValueChanged={(e) => handleChange('USERID', e.value)} readOnly={true} /></td>
                            </tr>

                            <tr>
                                <td className='tit'>{glossary('USERNM')}</td>
                                <td colSpan={3}><SXTextBox value={tableData.USERNM} onValueChanged={(e) => handleChange('USERNM', e.value)} readOnly={true} /></td>
                            </tr>

                            <tr>
                                <td className='tit key'>{glossary('USERPWD')}<span>*</span></td>
                                <td colSpan={3}><SXTextBox value={tableData.USERPWD} onValueChanged={(e) => handleChange('USERPWD', e.value)} mode="password" /></td>
                            </tr>

                            <tr>
                                <td className='tit'>{glossary('EMPNO')}</td>
                                <td colSpan={3}><SXTextBox value={tableData.EMPNO} onValueChanged={(e) => handleChange('EMPNO', e.value)} readOnly={true} /></td>
                            </tr>

                            <tr>
                                <td className='tit'>{glossary('EMPNM')}</td>
                                <td colSpan={3}><SXTextBox value={tableData.EMPNM} onValueChanged={(e) => handleChange('EMPNM', e.value)} readOnly={true} /></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </form>

            <div className='popup-btn'>
                <button className='save' onClick={handleSaveProfileClick}>{glossary('BTN_SAVE')}</button>
            </div>
        </div >
    );
}


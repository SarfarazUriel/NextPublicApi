//**********************************
// Page        : 액션로그 조회
// Creator     : LIM
//**********************************

'use client';

//React & Next.js
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXTextArea } from '@/components';

//Utils 
import { postApi, showToast } from '@/utils';

//Hooks
import { useDataInfo } from '@/hooks';

//Types
import { DetailProps } from '@/types';
import DetailFooterArea from '@/app/Common/Detail/DetailFooterArea';

export default function Detail(props: DetailProps) {
    const { selectData, conditionData, menuInfo, menuExInfo, typeInfo, onClose, onAction, children } = props;

    //Form Code & Path  
    const menu_id = 'ZM8110';
    const api_path = (view: string) => `/api/${menu_id}_${view}`;
    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    //숨김버튼
    const hideButton = ['BTN_SEARCH', 'BTN_DOWNLOAD', 'BTN_NEW', 'BTN_DELETE', 'BTN_SAVE'];

    //데이터 초기값
    const initData = {
        READONLY: false,
        SYSCD: null,
        LOG_DATE: null,
        LOG_CALLER: null,
        LOG_ACTION: null,
        LOG_TARGET: null,
        LOG_DETAILS: null,
        LOG_IPADDR: null,
        LOG_TMKEY: null,
        CRT_DATE: null,
        CRT_USERID: null,
        CRT_DATE_TEXT: null,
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

    //에디터 Ref
    const editorRef1 = useRef(null);

    //버튼 클릭 이벤트 
    const handleButtonClick = async (e: any, action: string, text?: string) => {
        const actionFunc = detailButtonAction[action];
        if (actionFunc) {
            await actionFunc(action);
        }
    };

    const detailButtonAction = {
        BTN_SAVE: async (action) => {
            try {
                const response = await postApi(api_path('UPD01'), tableData1, menu_id, action);

                if (response.ErrorCode === 0) {
                    showToast(message(response.ErrorMsg), 'success', 3000);

                    onAction(null, "BTN_SEARCH", null);
                    onClose();
                }
                else {
                    showToast(response.ErrorMsg, 'error', 3000);
                }
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
            }
        },
        //삭제 
        BTN_DELETE: async (action) => {
            try {
                const response = await postApi(api_path('DEL01'), tableData1, menu_id, action);

                if (response.ErrorCode === 0) {
                    showToast(message(response.ErrorMsg), 'success', 3000);

                    onAction(null, "BTN_SEARCH", null);
                    onClose();
                }
                else {
                    showToast(response.ErrorMsg, 'error', 3000);
                }
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
            }
        },
        //닫기
        BTN_CLOSE: async (action) => {
            onClose();
        },
        BTN_SEARCH: async (action) => { },
        BTN_NEW: async (action) => { },
        BTN_PRINT: async (action) => { },
        BTN_UPLOAD: async (action) => { },
        BTN_PROCESS: async (action) => { },
        BTN_DOWNLOAD: async (action) => { },
    }

    return (
        <div className='Detail-contents'>
            <form>
                <div className='tb_content tb100' style={{ display: "flex" }}>
                    <table>
                        <colgroup>
                            <col style={{ width: "20%" }} />
                            <col style={{ width: "30%" }} />
                            <col style={{ width: "20%" }} />
                            <col style={{ width: "30%" }} />
                        </colgroup>
                        <tbody>
                            <tr>
                                <td className='tit'>{glossary('LOG_CALLER')}</td>
                                <td><SXTextBox value={tableData1.LOG_CALLER} onValueChanged={(e) => handleChange('LOG_CALLER', e.value)} read='Y' /></td>

                                <td className='tit'>{glossary('LOG_ACTION')}</td>
                                <td><SXTextBox value={tableData1.LOG_ACTION} onValueChanged={(e) => handleChange('LOG_ACTION', e.value)} read='Y' /></td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('LOG_TARGET')}</td>
                                <td><SXTextBox value={tableData1.LOG_TARGET} onValueChanged={(e) => handleChange('LOG_TARGET', e.value)} read='Y' /></td>

                                <td className='tit'>{glossary('CRT_DATE_TEXT')}</td>
                                <td><SXTextBox value={tableData1.CRT_DATE_TEXT} onValueChanged={(e) => handleChange('CRT_DATE_TEXT', e.value)} read='Y' /></td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('LOG_IPADDR')}</td>
                                <td><SXTextBox value={tableData1.LOG_IPADDR} onValueChanged={(e) => handleChange('LOG_IPADDR', e.value)} read='Y' /></td>

                                <td className='tit'>{glossary('CRT_USERID')}</td>
                                <td><SXTextBox value={tableData1.CRT_USERID} onValueChanged={(e) => handleChange('CRT_USERID', e.value)} read='Y' /></td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('CONTENTS')}</td>
                                <td colSpan={3}><SXTextArea value={tableData1.LOG_DETAILS} onValueChanged={(e) => handleChange('LOG_DETAILS', e.value)} height='200' read='Y' /></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </form>

            <DetailFooterArea
                menu_id={menu_id}
                menuInfo={menuInfo}
                menuExInfo={menuExInfo}
                hideButton={hideButton}
                onAction={handleButtonClick}
            />
        </div>
    );
}


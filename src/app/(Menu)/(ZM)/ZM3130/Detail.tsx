//**********************************
// Page        : 메세지정보
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXCheckBox, SXSelectBox, SXTextArea } from '@/components';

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
    const menu_id = menuInfo[0]?.MENUID;
    const api_path = (view: string) => `/api/${menu_id}_${view}`;
    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    //숨김버튼
    const hideButton = ['BTN_SEARCH', 'BTN_DOWNLOAD', 'BTN_NEW'];

    //데이터 초기값
    const initData = {
        READONLY: false,
        MSGCD: null,
        MSGNM: null,
        LANGCD: null,
        TITLE: null,
        GLOBAL_YN: 'Y',
        MSG_CON_YN: 'N',
        MSG_BTN_YN: 'N',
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

    //#region 버튼 이벤트
    const handleButtonClick = async (e: any, action: string, text?: string) => {
        const actionFunc = detailButtonAction[action];
        if (actionFunc) {
            await actionFunc(action);
        }
    };

    const detailButtonAction = {
        BTN_SAVE: async (action) => {
            try {
                if (menuInfo[0]?.PERM_SAVE_YN === 'N') return;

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
                if (menuInfo[0]?.PERM_DEL_YN === 'N') return;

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
                                <td className='tit key'>{glossary('MSGCD')}<span>*</span></td>
                                <td><SXTextBox value={tableData1.MSGCD} onValueChanged={(e) => handleChange('MSGCD', e.value)} isValid={tableData1.MSGCD != null} readOnly={tableData1.READONLY} /></td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('MSGNM')}</td>
                                <td><SXTextBox value={tableData1.MSGNM} onValueChanged={(e) => handleChange('MSGNM', e.value)} /></td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('LANGCD')}<span>*</span></td>
                                <td><SXSelectBox value={tableData1.LANGCD} onValueChanged={(e) => handleChange('LANGCD', e.value)} dataSource={typeInfo["LANGCD"]} isValid={tableData1.LANGCD != null} readOnly={tableData1.READONLY} /></td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('TITLE')}</td>
                                <td><SXTextBox value={tableData1.TITLE} onValueChanged={(e) => handleChange('TITLE', e.value)} /></td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('GLOBAL_YN')}</td>
                                <td><SXCheckBox value={tableData1.GLOBAL_YN == 'Y'} onValueChanged={(e) => handleChange('GLOBAL_YN', e.value ? 'Y' : 'N')} /></td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('MSG_CON_YN')}</td>
                                <td><SXCheckBox value={tableData1.MSG_CON_YN == 'Y'} onValueChanged={(e) => handleChange('MSG_CON_YN', e.value ? 'Y' : 'N')} /></td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('MSG_BTN_YN')}</td>
                                <td><SXCheckBox value={tableData1.MSG_BTN_YN == 'Y'} onValueChanged={(e) => handleChange('MSG_BTN_YN', e.value ? 'Y' : 'N')} /></td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('REMARK')}</td>
                                <td><SXTextArea value={tableData1.REMARK} onValueChanged={(e) => handleChange('REMARK', e.value)} height='90' /></td>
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


//**********************************
// Page        : 자재단가정보
// Creator     : Lee su hwan
//**********************************

'use client';

//React & Next.js
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXCheckBox, SXNumberBox, SXDateBox, SXSelectBox, SXSearchBox, SXTextArea } from '@/components';
import DetailFooterArea from '@/app/Common/Detail/DetailFooterArea';

//Utils 
import { postApi, showToast } from '@/utils';

//Hooks
import { useDataInfo } from '@/hooks';

//Types
import { DetailProps } from '@/types';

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
        CORCD: null,
        VEND_CD: null,
        VEND_NM: null,
        PART_NO: null,
        PART_NM: null,
        BIZ_DIV: null,
        RECD: null,
        COST_DIV: null,
        COIN_CD: null,
        UCOST: null,
        TAX_TYPE: null,
        STA_DATE: new Date(),
        END_DATE: new Date('9999-12-31'),
        REMARK: null,
    };

    //데이터 State
    const [tableData1, setTableData1, handleChange] = useDataInfo(initData);

    //그리드 선택값이 있을경우 detail에 매칭처리
    useEffect(() => {
        if (selectData && Object.keys(selectData).length !== 0) {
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

    //#region 버튼 이벤트
    const handleButtonClick = async (e: any, action: string, text?: string) => {
        const actionFunc = detailButtonAction[action];
        if (actionFunc) {
            await actionFunc(action);
        }
    };

    const detailButtonAction = {
        //저장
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
    };
    //#endregion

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
                                <td className='tit key'>{glossary('VENDCD')}<span>*</span></td>
                                <td colSpan={3}>
                                    <SXSearchBox
                                        typeValue='VENDCD'
                                        value1={tableData1.VEND_CD}
                                        value2={tableData1.VEND_NM}
                                        onValueChanged1={(e) => handleChange('VEND_CD', e.value)}
                                        onValueChanged2={(e) => handleChange('VEND_NM', e.value)}
                                        onSelect={(data) => {
                                            handleChange('VEND_CD', data.TYPECD);
                                            handleChange('VEND_NM', data.TYPENM);
                                        }}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('PART_NO')}<span>*</span></td>
                                <td colSpan={3}>
                                    <SXSearchBox
                                        typeValue='PARTNO'
                                        value1={tableData1.PART_NO}
                                        value2={tableData1.PART_NM}
                                        onValueChanged1={(e) => handleChange('PART_NO', e.value)}
                                        onValueChanged2={(e) => handleChange('PART_NM', e.value)}
                                        onSelect={(data) => {
                                            handleChange('PART_NO', data.TYPECD);
                                            handleChange('PART_NM', data.TYPENM);
                                        }}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('BIZ_DIV')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.BIZ_DIV}
                                        onValueChanged={(e) => handleChange('BIZ_DIV', e.value)}
                                        dataSource={typeInfo["BIZ_DIV"]}
                                    />
                                </td>
                                <td className='tit'>{glossary('RECD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.RECD}
                                        onValueChanged={(e) => handleChange('RECD', e.value)}
                                        dataSource={typeInfo["RECD"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('COST_DIV')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.COST_DIV}
                                        onValueChanged={(e) => handleChange('COST_DIV', e.value)}
                                        dataSource={typeInfo["COST_DIV"]}
                                    />
                                </td>
                                <td className='tit'>{glossary('COIN_CD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.COIN_CD}
                                        onValueChanged={(e) => handleChange('COIN_CD', e.value)}
                                        dataSource={typeInfo["COINCD"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('UCOST')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.UCOST}
                                        onValueChanged={(e) => handleChange('UCOST', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('TAX_TYPE')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.TAX_TYPE}
                                        onValueChanged={(e) => handleChange('TAX_TYPE', e.value)}
                                        dataSource={typeInfo["TAX_TYPE"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('STA_DATE')}<span>*</span></td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.STA_DATE}
                                        onValueChanged={(e) => handleChange('STA_DATE', e.value)}
                                        isValid={tableData1.STA_DATE != null}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                                <td className='tit'>{glossary('END_DATE')}</td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.END_DATE}
                                        onValueChanged={(e) => handleChange('END_DATE', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('REMARK')}</td>
                                <td colSpan={3}>
                                    <SXTextArea
                                        value={tableData1.REMARK}
                                        onValueChanged={(e) => handleChange('REMARK', e.value)}
                                    />
                                </td>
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

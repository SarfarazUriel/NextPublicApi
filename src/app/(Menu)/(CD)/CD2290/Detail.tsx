//**********************************
// Page        : 생산 품목정보
// Creator     : Kwon Ga ryeong
//**********************************
'use client';

//React & Next.js
import React, { useEffect, useMemo } from 'react';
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
        BIZCD: conditionData.BIZCD,
        PART_NO: null,
        PART_NM: null,
        LINE_CD: null,
        LINE_NM: null,
        WORK_SEQ: null,
        ALC_RTE: null,
        PRE_WORK_TIME: null,
        LAST_LINE_YN: 'N',
        CASECD: null,
        VOL_QTY: null,
        STD_LINE_YN: 'N',
        USE_YN: 'Y',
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

    const jsonFilter_BIZCD = useMemo(() => {
        return [{ BIZCD: tableData1.BIZCD }];
    }, [tableData1.BIZCD]);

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
                                <td className='tit key'>{glossary('LINE_CD')}<span>*</span></td>
                                <td colSpan={3}>
                                    <SXSearchBox
                                        typeValue='LINECD'
                                        value1={tableData1.LINE_CD}
                                        value2={tableData1.LINE_NM}
                                        onValueChanged1={(e) => handleChange('LINE_CD', e.value)}
                                        onValueChanged2={(e) => handleChange('LINE_NM', e.value)}
                                        onSelect={(data) => {
                                            handleChange('LINE_CD', data.TYPECD);
                                            handleChange('LINE_NM', data.TYPENM);
                                        }}
                                        jsonfilter={jsonFilter_BIZCD}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('WORK_SEQ')}<span>*</span></td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.WORK_SEQ}
                                        onValueChanged={(e) => handleChange('WORK_SEQ', e.value)}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                                <td className='tit'>{glossary('ALC_RTE')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.ALC_RTE}
                                        onValueChanged={(e) => handleChange('ALC_RTE', e.value)}

                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('CASECD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.CASECD}
                                        onValueChanged={(e) => handleChange('CASECD', e.value)}
                                        dataSource={typeInfo["CASECD"]}
                                    />
                                </td>
                                <td className='tit'>{glossary('PRE_WORK_TIME')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.PRE_WORK_TIME}
                                        onValueChanged={(e) => handleChange('PRE_WORK_TIME', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('VOL_QTY')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.VOL_QTY}
                                        onValueChanged={(e) => handleChange('VOL_QTY', e.value)}
                                        dataSource={typeInfo["VOL_QTY"]}
                                    />
                                </td>
                                <td className='tit'>{glossary('PRE_WORK_TIME')}</td>
                                <td>
                                    <SXCheckBox
                                        value={tableData1.PRE_WORK_TIME === "Y"}
                                        onValueChanged={(e) => handleChange('PRE_WORK_TIME', e.value ? 'Y' : 'N')}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('USE_YN')}</td>
                                <td>
                                    <SXCheckBox
                                        value={tableData1.USE_YN === "Y"}
                                        onValueChanged={(e) => handleChange('USE_YN', e.value ? 'Y' : 'N')}
                                    />
                                </td>
                                <td className='tit'>{glossary('STD_LINE_YN')}</td>
                                <td>
                                    <SXCheckBox
                                        value={tableData1.STD_LINE_YN === "Y"}
                                        onValueChanged={(e) => handleChange('STD_LINE_YN', e.value ? 'Y' : 'N')}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('BIZCD')}<span>*</span></td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.BIZCD}
                                        onValueChanged={(e) => handleChange('BIZCD', e.value)}
                                        dataSource={typeInfo["BIZCD"]}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                                <td className='tit'>{glossary('REMARK')}</td>
                                <td>
                                    <SXTextBox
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

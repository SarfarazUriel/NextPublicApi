//**********************************
// Page        : 결근휴가원등록
// Creator     : Lee su hwan
//**********************************
'use client';

//React & Next.js
import React, { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXCheckBox, SXNumberBox, SXDateBox, SXSelectBox, SXSearchBox, SXTextArea, SXRadioGroup } from '@/components';
import DetailFooterArea from '@/app/Common/Detail/DetailFooterArea';

//Utils 
import { postApi, showToast } from '@/utils';

//Hooks
import { useDataInfo, useGridInfo } from '@/hooks';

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
    const hideButton = ['BTN_SEARCH', 'BTN_DOWNLOAD', 'BTN_NEW', 'BTN_REGISTER'];

    const { gridReady, gridInfo, columnInfo, columnJson } = useGridInfo(menu_id);

    //데이터 초기값
    const initData = {
        READONLY: false,
        ATN_QUITT_DATE: new Date(),
        EMPNO: null,
        EMP_NM: null,
        ATN_QUITTCD: null,
        ATN_QUITT_TM: null,
        ACCID_REASON: null,
        NATION_CODE: null,
        BIZ_TRIP_REGN: null,
        TRIP_AREA: null,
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
        } else {
            setTableData1({ ...initData });
        }
    }, [selectData]);

    //#region 버튼 이벤트
    const handleButtonClick = async (e: any, action: string) => {
        const actionFunc = detailButtonAction[action];
        if (actionFunc) await actionFunc(action);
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
                <div className='tb_content tb100'>
                    <table>
                        <colgroup>
                            <col style={{ width: "15%" }} />
                            <col style={{ width: "35%" }} />
                            <col style={{ width: "15%" }} />
                            <col style={{ width: "35%" }} />
                        </colgroup>
                        <tbody>
                            <tr>
                                <td className='tit key'>{glossary('ATN_QUITT_DATE')}<span>*</span></td>
                                <td colSpan={3}>
                                    <SXDateBox
                                        value={tableData1.ATN_QUITT_DATE}
                                        onValueChanged={(e) => handleChange('ATN_QUITT_DATE', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('EMPNO')}<span>*</span></td>
                                <td colSpan={3}>
                                    <SXSearchBox
                                        typeValue='EMPNO'
                                        value1={tableData1.EMPNO}
                                        value2={tableData1.EMP_NM}
                                        onValueChanged1={(e) => handleChange('EMPNO', e.value)}
                                        onValueChanged2={(e) => handleChange('EMP_NM', e.value)}
                                        onSelect={(data) => {
                                            handleChange('EMPNO', data.TYPECD);
                                            handleChange('EMP_NM', data.TYPENM);
                                        }}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('ATN_QUITTCD')}<span>*</span></td>
                                <td colSpan={3}>
                                    <SXSelectBox
                                        value={tableData1.ATN_QUITTCD}
                                        onValueChanged={(e) => handleChange('ATN_QUITTCD', e.value)}
                                        dataSource={typeInfo?.["ATN_QUITTCD"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('ATN_QUITT_TM')}</td>
                                <td colSpan={3}>
                                    <SXNumberBox
                                        value={tableData1.ATN_QUITT_TM}
                                        onValueChanged={(e) => handleChange('ATN_QUITT_TM', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('ACCID_REASON')}</td>
                                <td colSpan={3}>
                                    <SXTextBox
                                        value={tableData1.ACCID_REASON}
                                        onValueChanged={(e) => handleChange('ACCID_REASON', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('NATION_CODE')}</td>
                                <td colSpan={3}>
                                    <SXSelectBox
                                        value={tableData1.NATION_CODE}
                                        onValueChanged={(e) => handleChange('NATION_CODE', e.value)}
                                        dataSource={typeInfo?.["NATION_CODE"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('BIZ_TRIP_REGN')}</td>
                                <td colSpan={3}>
                                    <SXTextBox
                                        value={tableData1.BIZ_TRIP_REGN}
                                        onValueChanged={(e) => handleChange('BIZ_TRIP_REGN', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('TRIP_AREA')}</td>
                                <td colSpan={3}>
                                    <SXTextBox
                                        value={tableData1.TRIP_AREA}
                                        onValueChanged={(e) => handleChange('TRIP_AREA', e.value)}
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
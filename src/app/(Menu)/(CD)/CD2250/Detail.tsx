//**********************************
// Page        : ALC 품번관리
// Creator     : Kwon Ga ryeong
//**********************************

'use client';

//React & Next.js
import React, { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXCheckBox, SXNumberBox, SXDateBox, SXSelectBox, SXSearchBox } from '@/components';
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
        VEND_CD: null,
        VEND_NM: null,
        ALC_CD: null,
        VIN_CD: null,
        PLANT_DIV: null,
        LINE_CD: null,
        LINE_NM: null,
        ASSY_NO: null,
        ASSY_NM: null,
        STA_DATE: new Date(),
        FIN_DATE: new Date('9999-12-31')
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
                            <col style={{ width: "25%" }} />
                            <col style={{ width: "75%" }} />
                        </colgroup>
                        <tbody>
                            <tr>
                                <td className='tit key'>{glossary('VEND_CD')}<span>*</span></td>
                                <td>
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
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('ALC_CD')}<span>*</span></td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.ALC_CD}
                                        onValueChanged={(e) => handleChange('ALC_CD', e.value)}
                                        isValid={tableData1.ALC_CD != null}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('VIN_CD')}<span>*</span></td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.VIN_CD}
                                        onValueChanged={(e) => handleChange('VIN_CD', e.value)}
                                        isValid={tableData1.VIN_CD != null}
                                        dataSource={typeInfo["VIN_CD"]}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('PLANT_DIV')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.PLANT_DIV}
                                        onValueChanged={(e) => handleChange('PLANT_DIV', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('LINE_CD')}</td>
                                <td>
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
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('ASSY_NO')}<span>*</span></td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.ASSY_NO}
                                        onValueChanged={(e) => handleChange('ASSY_NO', e.value)}
                                        isValid={tableData1.ASSY_NO != null}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('STA_DATE')}</td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.STA_DATE}
                                        onValueChanged={(e) => handleChange('STA_DATE', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('FIN_DATE')}</td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.FIN_DATE}
                                        onValueChanged={(e) => handleChange('FIN_DATE', e.value)}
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

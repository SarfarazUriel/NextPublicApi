//**********************************
// Page        : 라인정보
// Creator     : Kwon Ga ryeong
//**********************************
'use client';

//React & Next.js
import React, { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXCheckBox, SXSelectBox, SXNumberBox, SXDateBox, SXSearchBox } from '@/components';
import DetailFooterArea from '@/app/Common/Detail/DetailFooterArea';

//Utils 
import { postApi, showToast } from '@/utils';

//Hooks
import { useDataInfo } from '@/hooks';

//Types
import { DetailProps } from '@/types';

//Zustand store
import { useAuthStore } from '@/store/authStore';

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
        LINE_CD: null,
        LINE_NM: null,
        LINE_DIV: null,
        VIN_CD: null,
        ITEM_CD: null,
        POS_CD: null,
        PROG_CD: null,
        SUM_LINE_CD: null,
        STA_DATE: new Date(),
        END_DATE: new Date('9999-12-31'),
        WORK_MAN_CNT: null,
        BAL_RATE: null,
        MIN_CT: null,
        MAX_CT: null,
        RUN_UPH: null,
        STD_UPH: null,
        BOM_MAN_YN: 'N',
        PRD_RES_YN: 'N',
        INV_MAN_YN: 'N',
        MAT_STK: null,
        MAT_STK_NM: null,
        PROD_STK: null,
        PROD_STK_NM: null,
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
                                <td className='tit key'>{glossary('LINE_CD')}<span>*</span></td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.LINE_CD}
                                        onValueChanged={(e) => handleChange('LINE_CD', e.value)}
                                        isValid={tableData1.LINE_CD != null}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                                <td className='tit key' >{glossary('BIZCD')}<span>*</span></td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.BIZCD}
                                        onValueChanged={(e) => handleChange('BIZCD', e.value)}
                                        dataSource={typeInfo["BIZCD"]}
                                        readOnly={tableData1.READONLY == false ? useAuthStore.getState()?.userInfo?.[0]?.ADMIN_YN !== 'Y' : true}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('LINE_NM')}<span>*</span></td>
                                <td colSpan={3}>
                                    <SXTextBox
                                        value={tableData1.LINE_NM}
                                        onValueChanged={(e) => handleChange('LINE_NM', e.value)}
                                        isValid={tableData1.LINE_NM != null}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('LINE_DIV')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.LINE_DIV}
                                        onValueChanged={(e) => handleChange('LINE_DIV', e.value)}
                                        dataSource={typeInfo["LINE_DIV"]}
                                    />
                                </td>
                                <td className='tit'>{glossary('VIN_CD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.VIN_CD}
                                        onValueChanged={(e) => handleChange('VIN_CD', e.value)}
                                        dataSource={typeInfo["VIN_CD"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('ITEM_CD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.ITEM_CD}
                                        onValueChanged={(e) => handleChange('ITEM_CD', e.value)}
                                        dataSource={typeInfo["ITEM_CD"]}
                                    />
                                </td>
                                <td className='tit'>{glossary('POS_CD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.POS_CD}
                                        onValueChanged={(e) => handleChange('POS_CD', e.value)}
                                        dataSource={typeInfo["POS_CD"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('PROG_CD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.PROG_CD}
                                        onValueChanged={(e) => handleChange('PROG_CD', e.value)}
                                        dataSource={typeInfo["PROG_CD"]}
                                    />
                                </td>
                                <td className='tit'>{glossary('SUM_LINE_CD')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.SUM_LINE_CD}
                                        onValueChanged={(e) => handleChange('SUM_LINE_CD', e.value)}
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
                                <td className='tit'>{glossary('END_DATE')}</td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.END_DATE}
                                        onValueChanged={(e) => handleChange('END_DATE', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('WORK_MAN_CNT')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.WORK_MAN_CNT}
                                        onValueChanged={(e) => handleChange('WORK_MAN_CNT', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('BAL_RATE')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.BAL_RATE}
                                        onValueChanged={(e) => handleChange('BAL_RATE', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('MIN_CT')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.MIN_CT}
                                        onValueChanged={(e) => handleChange('MIN_CT', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('MAX_CT')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.MAX_CT}
                                        onValueChanged={(e) => handleChange('MAX_CT', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('RUN_UPH')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.RUN_UPH}
                                        onValueChanged={(e) => handleChange('RUN_UPH', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('STD_UPH')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.STD_UPH}
                                        onValueChanged={(e) => handleChange('STD_UPH', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('BOM_MAN_YN')}</td>
                                <td>
                                    <SXCheckBox
                                        value={tableData1.BOM_MAN_YN === 'Y'}
                                        onValueChanged={(e) => handleChange('BOM_MAN_YN', e.value ? 'Y' : 'N')}
                                    />
                                </td>
                                <td className='tit'>{glossary('PRD_RES_YN')}</td>
                                <td>
                                    <SXCheckBox
                                        value={tableData1.PRD_RES_YN === 'Y'}
                                        onValueChanged={(e) => handleChange('PRD_RES_YN', e.value ? 'Y' : 'N')}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('INV_MAN_YN')}</td>
                                <td>
                                    <SXCheckBox
                                        value={tableData1.INV_MAN_YN === 'Y'}
                                        onValueChanged={(e) => handleChange('INV_MAN_YN', e.value ? 'Y' : 'N')}
                                    />
                                </td>
                                <td className='tit'></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('MAT_STK')}<span>*</span></td>
                                <td colSpan={3}>
                                    <SXSearchBox
                                        typeValue={'WARCD'}
                                        value1={tableData1.MAT_STK}
                                        value2={tableData1.MAT_STK_NM}
                                        onValueChanged1={(e) => handleChange('MAT_STK', e.value)}
                                        onValueChanged2={(e) => handleChange('MAT_STK_NM', e.value)}
                                        onSelect={(data) => {
                                            handleChange('MAT_STK', data.TYPECD);
                                            handleChange('MAT_STK_NM', data.TYPENM);
                                        }}
                                        jsonfilter={jsonFilter_BIZCD}
                                        isValid={tableData1.MAT_STK != null}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('PROD_STK')}<span>*</span></td>
                                <td colSpan={3}>
                                    <SXSearchBox
                                        typeValue={'WARCD'}
                                        value1={tableData1.PROD_STK}
                                        value2={tableData1.PROD_STK_NM}
                                        onValueChanged1={(e) => handleChange('PROD_STK', e.value)}
                                        onValueChanged2={(e) => handleChange('PROD_STK_NM', e.value)}
                                        onSelect={(data) => {
                                            handleChange('PROD_STK', data.TYPECD);
                                            handleChange('PROD_STK_NM', data.TYPENM);
                                        }}
                                        jsonfilter={jsonFilter_BIZCD}
                                        isValid={tableData1.PROD_STK != null}
                                        readOnly={tableData1.READONLY}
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

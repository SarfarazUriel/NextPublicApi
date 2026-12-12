//**********************************
// Page        : 자재P/NO관리
// Creator     : Kwon Ga ryeong
//**********************************
'use client';

//React & Next.js
import React, { useEffect } from 'react';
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
        PART_NO: null,
        PART_NM: null,
        VIN_CD: null,
        MATERIAL: null,
        PROD_DIV: 'M',
        SPEC: null,
        POS_CD: null,
        APP_DATE: new Date(),
        END_DATE: new Date('9999-12-31'),
        COLOR: null,
        REV_UNIT: null,
        PACK_QTY: 0,
        SAF_INV_QTY: 0,
        PAL_PACK: null,
        DEL_CYCLE: 0,
        DEL_DIV: null,
        ORD_REC_DIV: null,
        APP_PART: null,
        VEND_CD: null,
        VEND_NM: null,
        ITEM_DIV: null,
        FATCD: null,
        INSP_TYPE: null,
        SEQ_DIV: null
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
                                <td className='tit key'>{glossary('PART_NO')}<span>*</span></td>
                                <td colSpan={3}>
                                    <SXTextBox
                                        value={tableData1.PART_NO}
                                        onValueChanged={(e) => handleChange('PART_NO', e.value)}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('PART_NM')}<span>*</span></td>
                                <td colSpan={3}>
                                    <SXTextBox
                                        value={tableData1.PART_NM}
                                        onValueChanged={(e) => handleChange('PART_NM', e.value)}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>

                            <tr style={{ height: "10px" }} />

                            <tr>
                                <td className='tit'>{glossary('VIN_CD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.VIN_CD}
                                        onValueChanged={(e) => handleChange('VIN_CD', e.value)}
                                        dataSource={typeInfo["VIN_CD"]}
                                    />
                                </td>
                                <td className='tit'>{glossary('MATERIAL')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.MATERIAL}
                                        onValueChanged={(e) => handleChange('MATERIAL', e.value)}
                                        dataSource={typeInfo["MATERIAL"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('PROD_DIV')}<span>*</span></td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.PROD_DIV}
                                        onValueChanged={(e) => handleChange('PROD_DIV', e.value)}
                                        dataSource={typeInfo["PROD_DIV"]}
                                        readOnly={tableData1.READONLY}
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
                                <td className='tit key'>{glossary('APP_DATE')}<span>*</span></td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.APP_DATE}
                                        onValueChanged={(e) => handleChange('APP_DATE', e.value)}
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
                                <td className='tit'>{glossary('COLOR')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.COLOR}
                                        onValueChanged={(e) => handleChange('COLOR', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('SPEC')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.SPEC}
                                        onValueChanged={(e) => handleChange('SPEC', e.value)}
                                    />
                                </td>
                            </tr>

                            <tr style={{ height: "10px" }} />

                            <tr>
                                <td className='tit'>{glossary('REV_UNIT')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.REV_UNIT}
                                        onValueChanged={(e) => handleChange('REV_UNIT', e.value)}
                                        dataSource={typeInfo["REV_UNIT"]}
                                    />
                                </td>
                                <td className='tit'>{glossary('PACK_QTY')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.PACK_QTY}
                                        onValueChanged={(e) => handleChange('PACK_QTY', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('SAF_INV_QTY')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.SAF_INV_QTY}
                                        onValueChanged={(e) => handleChange('SAF_INV_QTY', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('PAL_PACK')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.PAL_PACK}
                                        onValueChanged={(e) => handleChange('PAL_PACK', e.value)}
                                        dataSource={typeInfo["PAL_PACK"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('DEL_CYCLE')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.DEL_CYCLE}
                                        onValueChanged={(e) => handleChange('DEL_CYCLE', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('DEL_DIV')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.DEL_DIV}
                                        onValueChanged={(e) => handleChange('DEL_DIV', e.value)}
                                        dataSource={typeInfo["DEL_DIV"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('ORD_REC_DIV')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.ORD_REC_DIV}
                                        onValueChanged={(e) => handleChange('ORD_REC_DIV', e.value)}
                                        dataSource={typeInfo["ORD_REC_DIV"]}
                                    />
                                </td>
                                <td className='tit'>{glossary('APP_PART')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.APP_PART}
                                        onValueChanged={(e) => handleChange('APP_PART', e.value)}
                                        dataSource={typeInfo["APP_PART"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('VEND_CD')}<span>*</span></td>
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

                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('FATCD')}<span>*</span></td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.FATCD}
                                        onValueChanged={(e) => handleChange('FATCD', e.value)}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                                <td className='tit'>{glossary('INSP_TYPE')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.INSP_TYPE}
                                        onValueChanged={(e) => handleChange('INSP_TYPE', e.value)}
                                        dataSource={typeInfo["INSP_TYPE"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('ITEM_DIV')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.ITEM_DIV}
                                        onValueChanged={(e) => handleChange('ITEM_DIV', e.value)}
                                        dataSource={typeInfo["ITEM_DIV"]}
                                    />
                                </td>
                                <td className='tit'>{glossary('SEQ_DIV')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.SEQ_DIV}
                                        onValueChanged={(e) => handleChange('SEQ_DIV', e.value)}
                                        dataSource={typeInfo["SEQ_DIV"]}
                                    />
                                </td>
                                <td className='tit'></td>
                                <td></td>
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

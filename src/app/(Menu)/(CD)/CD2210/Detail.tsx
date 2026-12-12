//**********************************
// Page        : 제품P/NO관리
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
        PART_NO: null,
        PART_NM: null,
        ASSY_COLOR: null,
        KEY_COLOR: null,
        SPEC: null,
        PROD_DIV: 'A',
        GRADE: null,
        SPEC1: null,
        SPEC2: null,
        SPEC3: null,
        SPEC4: null,
        APP_DATE: new Date(),
        END_DATE: new Date('9999-12-31'),
        LINE_CD: null,
        LINE_NM: null,
        MIP_YN: null,
        CUST_CD: null,
        CUST_NM: null,
        VIN_CD: null,
        VEND_CD: null,
        VEND_NM: null,
        APP_PART: null,
        POS_CD: null,
        ITEM_CD: null,
        APOS_CD: null,
        PACK_UNIT: null,
        PAL_PACK: null,
        PACK_QTY: 0,
        SAF_INV_QTY: 0,
        ALC: null,
        FATCD: null,
        PASS_DIV: null,
        SEQ_DIV: null,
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
                                <td className='tit'>{glossary('ASSY_COLOR')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.ASSY_COLOR}
                                        onValueChanged={(e) => handleChange('ASSY_COLOR', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('KEY_COLOR')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.KEY_COLOR}
                                        onValueChanged={(e) => handleChange('KEY_COLOR', e.value)}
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
                                <td className='tit'>{glossary('SPEC')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.SPEC}
                                        onValueChanged={(e) => handleChange('SPEC', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('GRADE')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.GRADE}
                                        onValueChanged={(e) => handleChange('GRADE', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('MIP_YN')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.MIP_YN}
                                        onValueChanged={(e) => handleChange('MIP_YN', e.value)}
                                        dataSource={typeInfo["MIP_YN"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('SPEC1')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.SPEC1}
                                        onValueChanged={(e) => handleChange('SPEC1', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('SPEC2')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.SPEC2}
                                        onValueChanged={(e) => handleChange('SPEC2', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('SPEC3')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.SPEC3}
                                        onValueChanged={(e) => handleChange('SPEC3', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('SPEC4')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.SPEC4}
                                        onValueChanged={(e) => handleChange('SPEC4', e.value)}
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
                                <td className='tit key'>{glossary('END_DATE')}<span>*</span></td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.END_DATE}
                                        onValueChanged={(e) => handleChange('END_DATE', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('LINE_CD')}</td>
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
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('CUST_CD')}</td>
                                <td colSpan={3}>
                                    <SXSearchBox
                                        typeValue='VENDCD'
                                        value1={tableData1.CUST_CD}
                                        value2={tableData1.CUST_NM}
                                        onValueChanged1={(e) => handleChange('CUST_CD', e.value)}
                                        onValueChanged2={(e) => handleChange('CUST_NM', e.value)}
                                        onSelect={(data) => {
                                            handleChange('CUST_CD', data.TYPECD);
                                            handleChange('CUST_NM', data.TYPENM);
                                        }}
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

                            <tr style={{ height: "10px" }} />

                            <tr>
                                <td className='tit'>{glossary('PACK_UNIT')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.PACK_UNIT}
                                        onValueChanged={(e) => handleChange('PACK_UNIT', e.value)}
                                        dataSource={typeInfo["PACK_UNIT"]}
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
                                <td className='tit'>{glossary('PACK_QTY')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.PACK_QTY}
                                        onValueChanged={(e) => handleChange('PACK_QTY', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('SAF_INV_QTY')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.SAF_INV_QTY}
                                        onValueChanged={(e) => handleChange('SAF_INV_QTY', e.value)}
                                    />
                                </td>
                            </tr>

                            <tr style={{ height: "10px" }} />

                            <tr>
                                <td className='tit'>{glossary('ALC')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.ALC}
                                        onValueChanged={(e) => handleChange('ALC', e.value)}
                                    />
                                </td>
                                <td className='tit key'>{glossary('FATCD')}<span>*</span></td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.FATCD}
                                        onValueChanged={(e) => handleChange('FATCD', e.value)}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('PASS_DIV')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.PASS_DIV}
                                        onValueChanged={(e) => handleChange('PASS_DIV', e.value)}
                                        dataSource={typeInfo["PASS_DIV"]}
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

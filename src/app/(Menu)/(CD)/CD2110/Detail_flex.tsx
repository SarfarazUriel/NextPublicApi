//**********************************
// Page        : 거래처정보
// Creator     : Kwon Ga ryeong
//**********************************
'use client';

//React & Next.js
import React, { useEffect } from 'react';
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
    const { selectData, menuInfo, typeInfo, onClose, onAction } = props;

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
        VEND_TYPE: null,
        VEND_ALIAS: null,
        TRANS_YN: 'N',
        REG_NO: null,
        CEO_NM: null,
        TRANS_STA_DATE: new Date(),
        TRANS_END_DATE: new Date('9999-12-31'),
        BIZ_CATEGORY: null,
        BIZ_SECTORS: null,
        PRODUCT_NM: null,
        TEL_NO: null,
        FAX_NO: null,
        POST_CD: null,
        ADDR: null,
        MAIN_NM: null,
        MAIL_ID: null,
        NAT_CD: null,
        COIN_CD: null,
        TAX_TYPE: null,
        TAX_CREAT: null,
        ACCTNO: null,
        BANK_NAME: null,
        ACCT_NAME: null,
        SALE_EMP: null,
        SALE_EMP_TEL: null,
        SALE_EMP_MAIL: null,
        SALE_ITEM: null,
        HOME_PAGE: null,
        CRE_SCM_ACCT: 'N',
        SEQ_DIV: null,
        LOG_INFO: null,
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
        BTN_SAVE: async (action: string) => {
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
                    <div className='left'>
                        <table>
                            <colgroup>
                                <col style={{ width: "25%" }} />
                                <col style={{ width: "25%" }} />
                                <col style={{ width: "25%" }} />
                                <col style={{ width: "25%" }} />
                            </colgroup>
                            <tbody>
                                <tr className='table-title'>
                                    <th className='fst-tb'>
                                        <span>거래처 정보 상세 1</span>
                                    </th>
                                </tr>
                                <tr>
                                    <td className='tit key'>{glossary('VEND_CD')}<span>*</span></td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.VEND_CD}
                                            onValueChanged={(e) => handleChange('VEND_CD', e.value)}
                                            isValid={tableData1.VEND_CD != null}
                                            readOnly={tableData1.READONLY}
                                        />
                                    </td>
                                    <td className='tit key'>{glossary('VEND_TYPE')}<span>*</span></td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.VEND_TYPE}
                                            onValueChanged={(e) => handleChange('VEND_TYPE', e.value)}
                                            dataSource={typeInfo["VEND_TYPE"]}
                                            readOnly={tableData1.READONLY}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit key'>{glossary('VEND_NM')}<span>*</span></td>
                                    <td colSpan={3}>
                                        <SXTextBox
                                            value={tableData1.VEND_NM}
                                            onValueChanged={(e) => handleChange('VEND_NM', e.value)}
                                            isValid={tableData1.VEND_NM != null}
                                            readOnly={tableData1.READONLY}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('VEND_ALIAS')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.VEND_ALIAS}
                                            onValueChanged={(e) => handleChange('VEND_ALIAS', e.value)}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('TRANS_YN')}</td>
                                    <td>
                                        <SXCheckBox
                                            value={tableData1.TRANS_YN === 'Y'}
                                            onValueChanged={(e) => handleChange('TRANS_YN', e.value ? 'Y' : 'N')}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('REG_NO')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.REG_NO}
                                            onValueChanged={(e) => handleChange('REG_NO', e.value)}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('CEO_NM')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.CEO_NM}
                                            onValueChanged={(e) => handleChange('CEO_NM', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('TRANS_STA_DATE')}</td>
                                    <td>
                                        <SXDateBox
                                            value={tableData1.TRANS_STA_DATE}
                                            onValueChanged={(e) => handleChange('TRANS_STA_DATE', e.value)}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('TRANS_END_DATE')}</td>
                                    <td>
                                        <SXDateBox
                                            value={tableData1.TRANS_END_DATE}
                                            onValueChanged={(e) => handleChange('TRANS_END_DATE', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('BIZ_CATEGORY')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.BIZ_CATEGORY}
                                            onValueChanged={(e) => handleChange('BIZ_CATEGORY', e.value)}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('BIZ_SECTORS')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.BIZ_SECTORS}
                                            onValueChanged={(e) => handleChange('BIZ_SECTORS', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('PRODUCT_NM')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.PRODUCT_NM}
                                            onValueChanged={(e) => handleChange('PRODUCT_NM', e.value)}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('POST_CD')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.POST_CD}
                                            onValueChanged={(e) => handleChange('POST_CD', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr style={{ height: '5px' }}></tr>
                                <tr>
                                    <td className='tit'>{glossary('TEL_NO')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.TEL_NO}
                                            onValueChanged={(e) => handleChange('TEL_NO', e.value)}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('FAX_NO')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.FAX_NO}
                                            onValueChanged={(e) => handleChange('FAX_NO', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('ADDR')}</td>
                                    <td colSpan={3}>
                                        <SXTextBox
                                            value={tableData1.ADDR}
                                            onValueChanged={(e) => handleChange('ADDR', e.value)}
                                            isValid={tableData1.ADDR?.trim() !== ''}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('MAIN_NM')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.MAIN_NM}
                                            onValueChanged={(e) => handleChange('MAIN_NM', e.value)}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('MAIL_ID')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.MAIL_ID}
                                            onValueChanged={(e) => handleChange('MAIL_ID', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('HOME_PAGE')}</td>
                                    <td colSpan={3}>
                                        <SXTextBox
                                            value={tableData1.HOME_PAGE}
                                            onValueChanged={(e) => handleChange('HOME_PAGE', e.value)}
                                        />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className='right'>
                        <table>
                            <tbody>
                                <tr className='table-title'>
                                    <th className='fst-tb'>
                                        <span>거래처 정보 상세2</span>
                                    </th>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('NAT_CD')}</td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.NAT_CD}
                                            onValueChanged={(e) => handleChange('NAT_CD', e.value)}
                                            dataSource={typeInfo["NATIONCD"]}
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
                                    <td className='tit'>{glossary('TAX_TYPE')}</td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.TAX_TYPE}
                                            onValueChanged={(e) => handleChange('TAX_TYPE', e.value)}
                                            dataSource={typeInfo["TAX_TYPE"]}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('TAX_CREAT')}</td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.TAX_CREAT}
                                            onValueChanged={(e) => handleChange('TAX_CREAT', e.value)}
                                            dataSource={typeInfo["TAX_CREAT"]}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('ACCTNO')}</td>
                                    <td colSpan={3}>
                                        <SXTextBox
                                            value={tableData1.ACCTNO}
                                            onValueChanged={(e) => handleChange('ACCTNO', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('BANK_NAME')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.BANK_NAME}
                                            onValueChanged={(e) => handleChange('BANK_NAME', e.value)}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('ACCT_NAME')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.ACCT_NAME}
                                            onValueChanged={(e) => handleChange('ACCT_NAME', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('SALE_EMP')}</td>
                                    <td colSpan={3}>
                                        <SXTextBox
                                            value={tableData1.SALE_EMP}
                                            onValueChanged={(e) => handleChange('SALE_EMP', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('SALE_EMP_TEL')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.SALE_EMP_TEL}
                                            onValueChanged={(e) => handleChange('SALE_EMP_TEL', e.value)}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('SALE_ITEM')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.SALE_ITEM}
                                            onValueChanged={(e) => handleChange('SALE_ITEM', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('SALE_EMP_MAIL')}</td>
                                    <td colSpan={3}>
                                        <SXTextBox
                                            value={tableData1.SALE_EMP_MAIL}
                                            onValueChanged={(e) => handleChange('SALE_EMP_MAIL', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('CRE_SCM_ACCT')}</td>
                                    <td>
                                        <SXCheckBox
                                            value={tableData1.CRE_SCM_ACCT === 'Y'}
                                            onValueChanged={(e) => handleChange('CRE_SCM_ACCT', e.value ? 'Y' : 'N')}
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
                                <tr>
                                    <td className='tit'>{glossary('LOG_INFO')}</td>
                                    <td colSpan={3}>
                                        <SXTextBox
                                            value={tableData1.LOG_INFO}
                                            onValueChanged={(e) => handleChange('LOG_INFO', e.value)}
                                        />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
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

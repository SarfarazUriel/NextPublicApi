//**********************************
// Page        : 안전피복관리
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
    const hideButton = ['BTN_SEARCH', 'BTN_DOWNLOAD', 'BTN_NEW', 'BTN_DELETE'];

    //데이터 초기값
    const initData = {
        READONLY: false,
        DEPTCD: null,
        DEPTNM: null,
        EMPNO: null,
        EMPNM: null,
        PAY_DATE: new Date(),
        DRESS_TOP: null,
        DRESS_DOWN: null,
        DRESS_QTY: 0,
        SAFT_SHOES: null,
        SAFT_SHOES_QTY: 0,
        HARD_HAT: null,
        HARD_HAT_QTY: 0,
        REMARK: null,
        BIZCD: null,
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

    const jsonFilter_BIZCD = useMemo(() => {
        return [{ BIZCD: tableData1.BIZCD }];
    }, [tableData1.BIZCD]);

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
                                <td className='tit key'>{glossary('DEPTCD')}<span>*</span></td>
                                <td colSpan={3}>
                                    <SXSearchBox
                                        typeValue={'DEPTCD'}
                                        value1={tableData1.DEPTCD}
                                        value2={tableData1.DEPTNM}
                                        onValueChanged1={(e) => handleChange('DEPTCD', e.value)}
                                        onValueChanged2={(e) => handleChange('DEPTNM', e.value)}
                                        onSelect={(data) => {
                                            handleChange('DEPTCD', data.TYPECD);
                                            handleChange('DEPTNM', data.TYPENM);
                                        }}
                                        readOnly={tableData1.READONLY}
                                        jsonfilter={jsonFilter_BIZCD}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('EMPNO')}<span>*</span></td>
                                <td colSpan={3}>
                                    <SXSearchBox
                                        typeValue='EMPNO'
                                        value1={tableData1.EMPNO}
                                        value2={tableData1.EMPNM}
                                        onValueChanged1={(e) => handleChange('EMPNO', e.value)}
                                        onValueChanged2={(e) => handleChange('EMPNM', e.value)}
                                        onSelect={(data) => {
                                            handleChange('EMPNO', data.TYPECD);
                                            handleChange('EMPNM', data.TYPENM);
                                        }}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('PAY_DATE')}</td>
                                <td colSpan={2} >
                                    <SXDateBox
                                        value={tableData1.PAY_DATE}
                                        onValueChanged={(e) => handleChange('PAY_DATE', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('DRESS_TOP')}</td>
                                <td colSpan={3}>
                                    <SXTextBox
                                        value={tableData1.DRESS_TOP}
                                        onValueChanged={(e) => handleChange('DRESS_TOP', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('DRESS_DOWN')}</td>
                                <td colSpan={3}>
                                    <SXTextBox
                                        value={tableData1.DRESS_DOWN}
                                        onValueChanged={(e) => handleChange('DRESS_DOWN', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('DRESS_QTY')}</td>
                                <td colSpan={3}>
                                    <SXNumberBox
                                        value={tableData1.DRESS_QTY}
                                        onValueChanged={(e) => handleChange('DRESS_QTY', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('SAFT_SHOES')}</td>
                                <td colSpan={3}>
                                    <SXTextBox
                                        value={tableData1.SAFT_SHOES}
                                        onValueChanged={(e) => handleChange('SAFT_SHOES', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('SAFT_SHOES_QTY')}</td>
                                <td colSpan={3}>
                                    <SXNumberBox
                                        value={tableData1.SAFT_SHOES_QTY}
                                        onValueChanged={(e) => handleChange('SAFT_SHOES_QTY', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('HARD_HAT')}</td>
                                <td colSpan={3}>
                                    <SXTextBox
                                        value={tableData1.HARD_HAT}
                                        onValueChanged={(e) => handleChange('HARD_HAT', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('HARD_HAT_QTY')}</td>
                                <td colSpan={3}>
                                    <SXNumberBox
                                        value={tableData1.HARD_HAT_QTY}
                                        onValueChanged={(e) => handleChange('HARD_HAT_QTY', e.value)}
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
//**********************************
// Page        : 창고코드정보
// Creator     : Lee su hwan
//**********************************

'use client';

//React & Next.js
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXCheckBox, SXNumberBox, SXDateBox, SXSelectBox, SXTextArea, SXRadioGroup, SXSearchBox, SXImageViewer } from '@/components';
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
        EQP_CD: null,
        EQP_NM: null,
        EQP_NO: null, //설비번호
        UCOST: null, //설비가
        SPEC: null,
        MAKER: null,
        ASSET_NO: null,
        PRODUCT_DT: null,
        EQUIP_IMG: null,
        INSTALL_DT: null,
        OPERATION_DT: null,
        AIR_CONS: null,
        WEIGHT: null,
        MAX_PROD: null,
        ELECTRICAL_ENERGY: null,
        INSTALL_LOC: null,
        LINE_CD: null,
        LINE_NM: null,
        PROC_CD: null,
        USE_FLAG: 'Y',
        REMARKS: null,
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
                                <td className='tit key' >{glossary('BIZCD')}<span>*</span></td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.BIZCD}
                                        onValueChanged={(e) => handleChange('BIZCD', e.value)}
                                        dataSource={typeInfo["BIZCD"]}
                                        readOnly={tableData1.READONLY == false ? useAuthStore.getState()?.userInfo?.[0]?.ADMIN_YN !== 'Y' : true}
                                    />
                                </td>
                                <td colSpan={2} rowSpan={5}>
                                    <SXImageViewer
                                        value={tableData1.EQUIP_IMG}
                                        onChange={(e) => handleChange('EQUIP_IMG', e)}

                                        menuId={menuInfo?.[0]?.MENUID}
                                        read={false}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key' >{glossary('EQP_CD')}<span>*</span></td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.EQP_CD}
                                        onValueChanged={(e) => handleChange('EQP_CD', e.value)}
                                        isValid={tableData1.EQP_CD !== ""}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key' >{glossary('EQP_NM')}<span>*</span></td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.EQP_NM}
                                        onValueChanged={(e) => handleChange('EQP_NM', e.value)}
                                        isValid={tableData1.EQP_NM !== ""}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('EQP_NO')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.EQP_NO}
                                        onValueChanged={(e) => handleChange('EQP_NO', e.value)}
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
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('SPEC')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.SPEC}
                                        onValueChanged={(e) => handleChange('SPEC', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('MAKER')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.MAKER}
                                        onValueChanged={(e) => handleChange('MAKER', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('ASSET_NO')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.ASSET_NO}
                                        onValueChanged={(e) => handleChange('ASSET_NO', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('PRODUCT_DT')}</td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.PRODUCT_DT}
                                        onValueChanged={(e) => handleChange('PRODUCT_DT', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('INSTALL_DT')}</td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.INSTALL_DT}
                                        onValueChanged={(e) => handleChange('INSTALL_DT', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('OPERATION_DT')}</td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.OPERATION_DT}
                                        onValueChanged={(e) => handleChange('OPERATION_DT', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('AIR_CONS')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.AIR_CONS}
                                        onValueChanged={(e) => handleChange('AIR_CONS', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('WEIGHT')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.WEIGHT}
                                        onValueChanged={(e) => handleChange('WEIGHT', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('MAX_PROD')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.MAX_PROD}
                                        onValueChanged={(e) => handleChange('MAX_PROD', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('ELECTRICAL_ENERGY')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.ELECTRICAL_ENERGY}
                                        onValueChanged={(e) => handleChange('ELECTRICAL_ENERGY', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('INSTALL_LOC')}</td>
                                <td colSpan={3}>
                                    <SXTextBox
                                        value={tableData1.INSTALL_LOC}
                                        onValueChanged={(e) => handleChange('INSTALL_LOC', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('LINE_CD')}</td>
                                <td colSpan={3}>
                                    <SXSearchBox
                                        typeValue={'LINECD'}
                                        value1={tableData1.LINE_CD}
                                        value2={tableData1.LINE_NM}
                                        onValueChanged1={(e) => handleChange('LINE_CD', e.value)}
                                        onValueChanged2={(e) => handleChange('LINE_NM', e.value)}
                                        onSelect={(data) => {
                                            handleChange('LINE_CD', data.TYPECD);
                                            handleChange('LINE_NM', data.TYPENM);
                                        }}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('PROC_CD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.PROC_CD}
                                        onValueChanged={(e) => handleChange('PROC_CD', e.value)}
                                        dataSource={typeInfo["PROC_CD"]}
                                    />
                                </td>
                                <td className="tit">{glossary('USE_FLAG')}</td>
                                <td>
                                    <SXCheckBox
                                        value={tableData1.USE_FLAG == 'Y'}
                                        onValueChanged={(e) => handleChange('USE_FLAG', e.value ? 'Y' : 'N')}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('REMARKS')}</td>
                                <td colSpan={3}>
                                    <SXTextBox
                                        value={tableData1.REMARKS}
                                        onValueChanged={(e) => handleChange('REMARKS', e.value)}
                                    />
                                </td>
                            </tr>
                        </tbody>

                    </table>
                </div>
            </form >

            <DetailFooterArea
                menu_id={menu_id}
                menuInfo={menuInfo}
                menuExInfo={menuExInfo}
                hideButton={hideButton}
                onAction={handleButtonClick}
            />
        </div >
    );
}
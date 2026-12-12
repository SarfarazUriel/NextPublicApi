//**********************************
// Page        : 급여정보등록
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
        EMP_NO: null,
        EMP_NM: null,
        TAX_APP_YN: null,
        INSURNO: null,
        BANKCD: null,
        ACCTNO: null,
        ACCT_NAME: null,
        WRITE_DIV: null,
        YEAR_CHA_YN: null,
        MON_CHA_YN: null,
        PHY_CRE_YN: null,
        HEAL_INSUR_YN: null,
        PENS_INSUR_YN: null,
        EMP_INSUR_YN: null,
        FAM_SPO_YN: null,
        FAM_SUP_CNT: 0,
        HOBONG: null,
        RANKCD: null,
        BIZ_PLACE_CD: useAuthStore.getState()?.userInfo?.[0]?.BIZCD,
        PART_CD: null,
        EXP_TYPE: null,
        YEAR_CNT: 0,
        DAY_WORK_TIME: 0,
        EST_DEPT: null,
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
        }
        else {
            setTableData1({
                ...initData
            });
        }
    }, [selectData]);

    //#region 버튼 이벤트
    const handleButtonClick = async (e: any, action: string) => {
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
        return [{ BIZCD: tableData1.BIZ_PLACE_CD }];
    }, [tableData1.BIZ_PLACE_CD]);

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
                                <td className='tit key'>{glossary('EMP_NO')}<span>*</span></td>
                                <td colSpan={3}>
                                    <SXSearchBox
                                        typeValue='EMPNO'
                                        value1={tableData1.EMP_NO}
                                        value2={tableData1.EMP_NM}
                                        onValueChanged1={(e) => handleChange('EMP_NO', e.value)}
                                        onValueChanged2={(e) => handleChange('EMP_NM', e.value)}
                                        onSelect={(data) => {
                                            handleChange('EMP_NO', data.TYPECD);
                                            handleChange('EMP_NM', data.TYPENM);
                                        }}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className="tit">{glossary('TAX_APP_YN')}</td>
                                <td colSpan={3}>
                                    <SXRadioGroup
                                        value={tableData1.TAX_APP_YN}
                                        onValueChanged={(e) => handleChange('TAX_APP_YN', e.value)}
                                        dataSource={typeInfo?.["TAX_APP_YN"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('INSURNO')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.INSURNO}
                                        onValueChanged={(e) => handleChange('INSURNO', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('ACCTNO')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.ACCTNO}
                                        onValueChanged={(e) => handleChange('ACCTNO', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('BANKCD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.BANKCD}
                                        onValueChanged={(e) => handleChange('BANKCD', e.value)}
                                        dataSource={typeInfo?.["BANKCD"]}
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
                                <td className='tit'>{glossary('YEAR_CHA_YN')}</td>
                                <td>
                                    <SXCheckBox
                                        value={tableData1.YEAR_CHA_YN === 'Y'}
                                        onValueChanged={(e) => handleChange('YEAR_CHA_YN', e.value ? 'Y' : 'N')}
                                    />
                                </td>
                                <td className='tit'>{glossary('MON_CHA_YN')}</td>
                                <td>
                                    <SXCheckBox
                                        value={tableData1.MON_CHA_YN === 'Y'}
                                        onValueChanged={(e) => handleChange('MON_CHA_YN', e.value ? 'Y' : 'N')}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('PHY_CRE_YN')}</td>
                                <td>
                                    <SXCheckBox
                                        value={tableData1.PHY_CRE_YN === 'Y'}
                                        onValueChanged={(e) => handleChange('PHY_CRE_YN', e.value ? 'Y' : 'N')}
                                    />
                                </td>
                                <td className='tit'>{glossary('HEAL_INSUR_YN')}</td>
                                <td>
                                    <SXCheckBox
                                        value={tableData1.HEAL_INSUR_YN === 'Y'}
                                        onValueChanged={(e) => handleChange('HEAL_INSUR_YN', e.value ? 'Y' : 'N')}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('PENS_INSUR_YN')}</td>
                                <td>
                                    <SXCheckBox
                                        value={tableData1.PENS_INSUR_YN === 'Y'}
                                        onValueChanged={(e) => handleChange('PENS_INSUR_YN', e.value ? 'Y' : 'N')}
                                    />
                                </td>
                                <td className='tit'>{glossary('EMP_INSUR_YN')}</td>
                                <td>
                                    <SXCheckBox
                                        value={tableData1.EMP_INSUR_YN === 'Y'}
                                        onValueChanged={(e) => handleChange('EMP_INSUR_YN', e.value ? 'Y' : 'N')}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('FAM_SPO_YN')}</td>
                                <td>
                                    <SXCheckBox
                                        value={tableData1.FAM_SPO_YN === 'Y'}
                                        onValueChanged={(e) =>
                                            handleChange('FAM_SPO_YN', e.value ? 'Y' : 'N')
                                        }
                                    />
                                </td>

                                <td className='tit'>{glossary('FAM_SUP_CNT')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.FAM_SUP_CNT}
                                        onValueChanged={(e) =>
                                            handleChange('FAM_SUP_CNT', e.value)
                                        }
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('WRITE_DIV')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.WRITE_DIV}
                                        onValueChanged={(e) => handleChange('WRITE_DIV', e.value)}
                                        dataSource={typeInfo?.["WRITE_DIV"]}
                                    />
                                </td>
                                <td className='tit'>{glossary('HOBONG')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.HOBONG}
                                        onValueChanged={(e) => handleChange('HOBONG', e.value)}
                                        dataSource={typeInfo?.["HOBONG"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('RANKCD')}</td>
                                <td colSpan={3}>
                                    <SXSelectBox
                                        value={tableData1.RANKCD}
                                        onValueChanged={(e) => handleChange('RANKCD', e.value)}
                                        dataSource={typeInfo?.["RANKCD"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('BIZ_PLACE_CD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.BIZ_PLACE_CD}
                                        onValueChanged={(e) => handleChange('BIZ_PLACE_CD', e.value)}
                                        dataSource={typeInfo?.["BIZCD"]}
                                    />
                                </td>

                                <td className='tit'>{glossary('PART_CD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.PART_CD}
                                        onValueChanged={(e) => handleChange('PART_CD', e.value)}
                                        dataSource={typeInfo?.["PART_CD"]}
                                    />
                                </td>
                            </tr>

                            <tr>
                                <td className='tit'>{glossary('EXP_TYPE')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.EXP_TYPE}
                                        onValueChanged={(e) => handleChange('EXP_TYPE', e.value)}
                                        dataSource={typeInfo?.["EXP_TYPE"]}
                                    />
                                </td>
                                <td className='tit'>{glossary('EST_DEPT')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.EST_DEPT}
                                        onValueChanged={(e) => handleChange('EST_DEPT', e.value)}
                                        dataSource={typeInfo?.["EST_DEPT"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('YEAR_CNT')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.YEAR_CNT}
                                        onValueChanged={(e) => handleChange('YEAR_CNT', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('DAY_WORK_TIME')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.DAY_WORK_TIME}
                                        onValueChanged={(e) => handleChange('DAY_WORK_TIME', e.value)}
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
                hideButton={hideButton}
                onAction={handleButtonClick}
            />
        </div>
    );
}
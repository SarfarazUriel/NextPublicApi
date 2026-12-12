//**********************************
// Page        : 부서정보
// Creator     : Lee su hwan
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
        DEPT_CD: null,
        DEPT_NM: null,
        DEPT_NM_SHORT: null,
        ST_DAY: new Date(),
        ED_DAY: new Date('9999-12-31'),
        DEPT_TYPE: null,
        HEAD_EMP_NO: null,
        HEAD_EMP_NM: null,
        SORT: null,
        USE_CD: 'Y',
        DOC_COR: null,
        DOC_DEPT: null,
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
                            <col style={{ width: "30%" }} />
                            <col style={{ width: "70%" }} />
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
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('DEPT_CD')}<span>*</span></td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.DEPT_CD}
                                        onValueChanged={(e) => handleChange('DEPT_CD', e.value)}
                                        isValid={tableData1.DEPT_CD != null}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('DEPT_NM')}<span>*</span></td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.DEPT_NM}
                                        onValueChanged={(e) => handleChange('DEPT_NM', e.value)}
                                        isValid={tableData1.DEPT_CD != null}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('DEPT_TYPE')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.DEPT_TYPE}
                                        onValueChanged={(e) => handleChange('DEPT_TYPE', e.value)}
                                        dataSource={typeInfo["DEPT_TYPE"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('USE_CD')}</td>
                                <td>
                                    <SXCheckBox
                                        value={tableData1.USE_CD === 'Y'}
                                        onValueChanged={(e) => handleChange('USE_CD', e.value ? 'Y' : 'N')}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('DEPT_NM_SHORT')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.DEPT_NM_SHORT}
                                        onValueChanged={(e) => handleChange('DEPT_NM_SHORT', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('ST_DAY')}</td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.ST_DAY}
                                        onValueChanged={(e) => handleChange('ST_DAY', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('ED_DAY')}</td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.ED_DAY}
                                        onValueChanged={(e) => handleChange('ED_DAY', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('HEAD_EMP_NO')}</td>
                                <td colSpan={3}>
                                    <SXSearchBox
                                        typeValue={'EMPNO'}
                                        value1={tableData1.HEAD_EMP_NO}
                                        value2={tableData1.HEAD_EMP_NM}
                                        onValueChanged1={(e) => handleChange('HEAD_EMP_NO', e.value)}
                                        onValueChanged2={(e) => handleChange('HEAD_EMP_NM', e.value)}
                                        onSelect={(data) => {
                                            handleChange('HEAD_EMP_NO', data.TYPECD);
                                            handleChange('HEAD_EMP_NM', data.TYPENM);
                                        }}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('SORT')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.SORT}
                                        onValueChanged={(e) => handleChange('SORT', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('DOC_COR')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.DOC_COR}
                                        onValueChanged={(e) => handleChange('DOC_COR', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('DOC_DEPT')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.DOC_DEPT}
                                        onValueChanged={(e) => handleChange('DOC_DEPT', e.value)}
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

//**********************************
// Page        : 증명서 신청등록
// Creator     : Kwon Ga ryeong
//**********************************
'use client';

//React & Next.js
import React, { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXCheckBox, SXSelectBox, SXTextArea, SXNumberBox, SXFileUploader, SXDateBox, SXImageViewer, SXSearchBox } from '@/components';
import DetailFooterArea from '@/app/Common/Detail/DetailFooterArea';

//Utils 
import { postApi, showToast, fn_stringNow } from '@/utils';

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
        ISSUE_NO: null,
        EMP_NO: null,
        EMP_NM: null,
        REQ_DAY: fn_stringNow(),
        ISSUE_TYPE_CD: "001",
        CARRER_YN_CD: "000",
        ISSUE_DAY: null,
        DEPT_CD: null,
        DEPT_NM: null,
        RESPONSI_CD: null,
        POSITION_CD: null,
        CARRER_TERM: null,
        ISSUE_CNT: 1,
        ADDR: null,
        CHARGE_TASK: null,
        USE: null,
        STATE_CD: null,
        PRINT_DAY: null,
        BIZ_PLACE_CD: useAuthStore.getState()?.userInfo?.[0]?.BIZCD,
    }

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
                <div className='tb_content tb100' style={{ display: "flex" }}>
                    <table>
                        <colgroup>
                            <col style={{ width: "15%" }} />
                            <col style={{ width: "35%" }} />
                            <col style={{ width: "15%" }} />
                            <col style={{ width: "35%" }} />
                        </colgroup>
                        <tbody>
                            <tr>
                                <td className='tit key'>{glossary('ISSUE_TYPE_CD')}<span>*</span></td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.ISSUE_TYPE_CD}
                                        onValueChanged={(e) => handleChange('ISSUE_TYPE_CD', e.value)}
                                        dataSource={typeInfo["ISSUE_TYPE_CD"]}
                                    />
                                </td>
                                <td className='tit key'>{glossary('CARRER_YN_CD')}<span>*</span></td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.CARRER_YN_CD}
                                        onValueChanged={(e) => handleChange('CARRER_YN_CD', e.value)}
                                        dataSource={typeInfo["CARRER_YN_CD"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('ISSUE_CNT')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.ISSUE_CNT}
                                        onValueChanged={(e) => handleChange('ISSUE_CNT', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('ISSUE_NO')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.ISSUE_NO}
                                        onValueChanged={(e) => handleChange('ISSUE_NO', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('REQ_DAY')}<span>*</span></td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.REQ_DAY}
                                        onValueChanged={(e) => handleChange('REQ_DAY', e.value)}
                                    />
                                </td>
                                <td className='tit'>{glossary('PRINT_DAY')}</td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.PRINT_DAY}
                                        onValueChanged={(e) => handleChange('PRINT_DAY', e.value)}
                                        read='Y'
                                    />
                                </td>
                            </tr>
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

                                            //사원정보
                                            handleChange('DEPT_CD', data.DEPT_CD);
                                            handleChange('DEPT_NM', data.DEPT_NM);
                                            handleChange('RESPONSI_CD', data.RESPONSI_CD);
                                            handleChange('POSITION_CD', data.POSITION_CD);
                                            handleChange('ADDR', data.ADDR);
                                            handleChange('CARRER_TERM', data.CARRER_TERM);
                                            handleChange('CHARGE_TASK', data.CHARGE_TASK);
                                        }}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('DEPT_CD')}</td>
                                <td colSpan={3}>
                                    <SXSearchBox
                                        typeValue={'DEPTCD'}
                                        value1={tableData1.DEPT_CD}
                                        value2={tableData1.DEPT_NM}
                                        onValueChanged1={(e) => handleChange('DEPT_CD', e.value)}
                                        onValueChanged2={(e) => handleChange('DEPT_NM', e.value)}
                                        onSelect={(data) => {
                                            handleChange('DEPT_CD', data.TYPECD);
                                            handleChange('DEPT_NM', data.TYPENM);
                                        }}
                                        jsonfilter={jsonFilter_BIZCD}
                                        readOnly={true}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('RESPONSI_CD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.RESPONSI_CD}
                                        onValueChanged={(e) => handleChange('RESPONSI_CD', e.value)}
                                        dataSource={typeInfo["RESPONSI_CD"]}
                                        read='Y'
                                    />
                                </td>
                                <td className='tit'>{glossary('POSITION_CD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.POSITION_CD}
                                        onValueChanged={(e) => handleChange('POSITION_CD', e.value)}
                                        dataSource={typeInfo["POSITION_CD"]}
                                        read='Y'
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('ADDR')}</td>
                                <td colSpan={3}>
                                    <SXTextBox
                                        value={tableData1.ADDR}
                                        onValueChanged={(e) => handleChange('ADDR', e.value)}
                                        read='Y'
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('CARRER_TERM')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.CARRER_TERM}
                                        onValueChanged={(e) => handleChange('CARRER_TERM', e.value)}
                                        read='Y'
                                    />
                                </td>
                                <td className='tit'>{glossary('CHARGE_TASK')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.CHARGE_TASK}
                                        onValueChanged={(e) => handleChange('CHARGE_TASK', e.value)}
                                        dataSource={typeInfo["DUTY_CD"]}
                                        read='Y'
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('USE')}</td>
                                <td colSpan={3}>
                                    <SXTextBox
                                        value={tableData1.USE}
                                        onValueChanged={(e) => handleChange('USE', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('ISSUE_DAY')}</td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.ISSUE_DAY}
                                        onValueChanged={(e) => handleChange('ISSUE_DAY', e.value)}
                                        read='Y'
                                    />
                                </td>
                                <td className='tit'>{glossary('STATE_CD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.STATE_CD}
                                        onValueChanged={(e) => handleChange('STATE_CD', e.value)}
                                        dataSource={typeInfo["STATE_CD"]}
                                        read='Y'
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
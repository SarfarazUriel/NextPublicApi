//**********************************
// Page        : 증명서 발급 
// Creator     : Kwon Ga ryeong
//**********************************

'use client';

//React & Next.js
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXCheckBox, SXSelectBox, SXTextArea, SXNumberBox, SXFileUploader, SXDateBox, SXSearchBox } from '@/components';
import DetailFooterArea from '@/app/Common/Detail/DetailFooterArea';

//Utils 
import { postApi, postApiBufferResult, showToast, fn_stringNow } from '@/utils';

//Hooks
import { useDataInfo } from '@/hooks';

//Types
import { DetailProps } from '@/types';

export default function Detail(props: DetailProps) {
    const { selectData, menuInfo, typeInfo, onClose, onAction } = props;

    //Form Code & Path  
    const menu_id = menuInfo[0]?.MENUID;
    const api_path = (view: string) => `/api/${menu_id}_${view}`;
    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    //숨김버튼
    const hideButton = ['BTN_SEARCH', 'BTN_DOWNLOAD', 'BTN_NEW', 'BTN_DELETE'];

    //데이터 초기값
    const initData = {
        READONLY: true,
        ISSUE_NO: null,
        EMP_NO: null,
        EMP_NM: null,
        REQ_DAY: null,
        ISSUE_TYPE_CD: null,
        CARRER_YN_CD: null,
        ISSUE_DAY: null,
        DEPT_CD: null,
        DEPT_NM: null,
        RESPONSI_CD: null,
        POSITION_CD: null,
        CARRER_TERM: null,
        ISSUE_CNT: 0,
        ADDR: null,
        CHARGE_TASK: null,
        USE: null,
        ISSUE_EMP_NO: null,
        ISSUE_EMP_NM: null,
        STATE_CD: null,
        PRINT_DAY: fn_stringNow(),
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
        BTN_PRINT: async (action) => {
            try {
                if (menuInfo[0]?.PERM_PRINT_YN === 'N') return;

                const response = await postApiBufferResult('/api/HA1170Report', {
                    ISSUE_NO: tableData1.ISSUE_NO,
                });

                const pdfBlob = new Blob([response], { type: 'application/pdf' });

                const blobUrl = URL.createObjectURL(pdfBlob);
                window.open(blobUrl);
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
            }
        },
        //닫기
        BTN_CLOSE: async (action) => {
            onClose();
        },
        BTN_DELETE: async (action) => { },
        BTN_SEARCH: async (action) => { },
        BTN_NEW: async (action) => { },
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
                                <td className='tit'>{glossary('ISSUE_TYPE_CD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.ISSUE_TYPE_CD}
                                        onValueChanged={(e) => handleChange('ISSUE_TYPE_CD', e.value)}
                                        dataSource={typeInfo["ISSUE_TYPE_CD"]}
                                        read='Y'
                                    />
                                </td>
                                <td className='tit'>{glossary('CARRER_YN_CD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.CARRER_YN_CD}
                                        onValueChanged={(e) => handleChange('CARRER_YN_CD', e.value)}
                                        dataSource={typeInfo["CARRER_YN_CD"]}
                                        read='Y'
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('ISSUE_CNT')}</td>
                                <td>
                                    <SXNumberBox
                                        value={tableData1.ISSUE_CNT}
                                        onValueChanged={(e) => handleChange('ISSUE_CNT', e.value)}
                                        read='Y'
                                    />
                                </td>
                                <td className='tit'>{glossary('ISSUE_NO')}</td>
                                <td>
                                    <SXTextBox
                                        value={tableData1.ISSUE_NO}
                                        onValueChanged={(e) => handleChange('ISSUE_NO', e.value)}
                                        read='Y'
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('REQ_DAY')}</td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.REQ_DAY}
                                        onValueChanged={(e) => handleChange('REQ_DAY', e.value)}
                                        read='Y'
                                    />
                                </td>
                                <td className='tit'>{glossary('PRINT_DAY')}</td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.PRINT_DAY}
                                        onValueChanged={(e) => handleChange('PRINT_DAY', e.value)}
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
                                        }}
                                        readOnly={true}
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
                                        read='Y'
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('STATE_CD')}</td>
                                <td>
                                    <SXSelectBox
                                        value={tableData1.STATE_CD}
                                        onValueChanged={(e) => handleChange('STATE_CD', e.value)}
                                        dataSource={typeInfo["STATE_CD"]}
                                        read='Y'
                                    />
                                </td>
                                <td className='tit'>{glossary('ISSUE_DAY')}</td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.ISSUE_DAY}
                                        onValueChanged={(e) => handleChange('ISSUE_DAY', e.value)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit key'>{glossary('ISSUE_EMP_NO')}<span>*</span></td>
                                <td colSpan={3}>
                                    <SXSearchBox
                                        typeValue='EMPNO'
                                        value1={tableData1.ISSUE_EMP_NO}
                                        value2={tableData1.ISSUE_EMP_NM}
                                        onValueChanged1={(e) => handleChange('ISSUE_EMP_NO', e.value)}
                                        onValueChanged2={(e) => handleChange('ISSUE_EMP_NM', e.value)}
                                        onSelect={(data) => {
                                            handleChange('ISSUE_EMP_NO', data.TYPECD);
                                            handleChange('ISSUE_EMP_NM', data.TYPENM);
                                        }}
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

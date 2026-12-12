//**********************************
// Page        : 출퇴근관리
// Creator     : Lee su hwan
//**********************************
'use client';

//React & Next.js
import React, { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXDateBox, SXSelectBox, SXSearchBox, SXTextArea, SXButton } from '@/components';
import DetailFooterArea from '@/app/Common/Detail/DetailFooterArea';

//Utils 
import { postApi, showToast, fn_stringNow } from '@/utils';

//Hooks
import { useDataInfo } from '@/hooks';

//Types
import { DetailProps } from '@/types';
import { fn_dateToString, fn_timeFromDBFormat, fn_timeToDBFormat } from '@/utils/Helper/dateFormat';

export default function Detail(props: DetailProps) {
    const { selectData, conditionData, menuInfo, menuExInfo, typeInfo, onClose, onAction } = props;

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
        BIZCD: null,
        ATN_QUITT_DATE: new Date(),
        ATN_QUITT_EDATE: new Date(),
        EMPNO: null,
        EMPNM: null,
        WORK_GRADE: null,
        DATA_DIV: null,
        REMARK: null,
        ATTEN_TIME: null,
        QUITT_TIME: null,
    };

    //데이터 State
    const [tableData1, setTableData1, handleChange] = useDataInfo(initData);

    //그리드 선택값이 있을경우 detail에 매칭처리
    useEffect(() => {
        if (selectData && Object.keys(selectData).length !== 0) {
            setTableData1({
                ...initData,
                ...selectData,
                // DB의 'HHmmss' 형식을 Date 객체로 변환
                ATTEN_TIME: fn_timeFromDBFormat(selectData.ATTEN_TIME),
                QUITT_TIME: fn_timeFromDBFormat(selectData.QUITT_TIME),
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

    const detailButtonAction = {
        //저장
        BTN_SAVE: async (action) => {
            try {
                if (menuInfo[0]?.PERM_SAVE_YN === 'N') return;

                // 필수값 체크
                if (!tableData1.ATN_QUITT_DATE || !tableData1.EMPNO) {
                    showToast(message('MSG0150'), 'warning', 3000);
                    return;
                }

                // Date 객체를 DB 형식으로 변환하여 전송
                const submitData = {
                    ...tableData1,
                    ATN_QUITT_DATE: fn_dateToString(tableData1.ATN_QUITT_DATE, 'YYYY-MM-DD'),
                    ATN_QUITT_EDATE: fn_dateToString(tableData1.ATN_QUITT_EDATE, 'YYYY-MM-DD'),
                    ATTEN_TIME: fn_timeToDBFormat(tableData1.ATTEN_TIME),  // Date → 'HHmmss'
                    QUITT_TIME: fn_timeToDBFormat(tableData1.QUITT_TIME),  // Date → 'HHmmss'
                };

                const response = await postApi(api_path('UPD01'), submitData, menu_id, action);

                if (response.ErrorCode === 0) {
                    showToast(message(response.ErrorMsg), 'success', 3000);
                    onAction(null, "BTN_SEARCH", null);
                    onClose();
                } else {
                    showToast(response.ErrorMsg, 'error', 3000);
                }
            } catch (ex) {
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
                } else {
                    showToast(response.ErrorMsg, 'error', 3000);
                }
            } catch (ex) {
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
                                <td className='tit key'>{glossary('ATN_QUITT_DATE')}<span>*</span></td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.ATN_QUITT_DATE}
                                        onValueChanged={(e) => handleChange('ATN_QUITT_DATE', e.value)}
                                        readOnly={tableData1.READONLY}
                                    />
                                </td>
                                <td className='tit key'>{glossary('ATN_QUITT_EDATE')}<span>*</span></td>
                                <td>
                                    <SXDateBox
                                        value={tableData1.ATN_QUITT_EDATE}
                                        onValueChanged={(e) => handleChange('ATN_QUITT_EDATE', e.value)}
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
                                <td className='tit'>{glossary('WORK_GRADE')}</td>
                                <td colSpan={3}>
                                    <SXSelectBox
                                        value={tableData1.WORK_GRADE}
                                        onValueChanged={(e) => handleChange('WORK_GRADE', e.value)}
                                        dataSource={typeInfo["WORK_GRADE"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('DATA_DIV')}</td>
                                <td colSpan={3}>
                                    <SXSelectBox
                                        value={tableData1.DATA_DIV}
                                        onValueChanged={(e) => handleChange('DATA_DIV', e.value)}
                                        dataSource={typeInfo["DATA_DIV"]}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('ATTEN_TIME')}</td>
                                <td colSpan={3}>
                                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                        <SXDateBox
                                            mode="time"
                                            value={tableData1.ATTEN_TIME}
                                            style={{ width: '200px' }}
                                            onValueChanged={(e) => handleChange('ATTEN_TIME', e.value)}
                                        />
                                        <SXButton
                                            buttonKey="BTN_ATTEN_TIME"
                                            buttonText="시간입력"
                                            onClick={() => {
                                                const now = new Date();

                                                const hours = String(now.getHours()).padStart(2, '0');
                                                const minutes = String(now.getMinutes()).padStart(2, '0');
                                                const timeStr = `${hours}:${minutes}`;

                                                handleChange('ATTEN_TIME', timeStr);
                                            }}
                                        />
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('QUITT_TIME')}</td>
                                <td colSpan={3}>
                                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                        <SXDateBox
                                            mode="time"
                                            value={tableData1.QUITT_TIME}
                                            onValueChanged={(e) => handleChange('QUITT_TIME', e.value)}
                                            style={{ width: '200px' }}
                                        />
                                        <SXButton
                                            buttonKey="BTN_QUITT_TIME"
                                            buttonText="시간입력"
                                            onClick={() => {
                                                const now = new Date();

                                                const hours = String(now.getHours()).padStart(2, '0');
                                                const minutes = String(now.getMinutes()).padStart(2, '0');
                                                const timeStr = `${hours}:${minutes}`;

                                                handleChange('QUITT_TIME', timeStr);
                                            }}
                                        />
                                    </div>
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
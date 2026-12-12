//**********************************
// Page        : 결근휴가원등록
// Creator     : Lee su hwan
//**********************************
'use client';

//React & Next.js
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXDateBox, SXDataGrid } from '@/components';
import { Loading } from '@/app/Common';
import DetailFooterArea from '@/app/Common/Detail/DetailFooterArea';

//Utils 
import i18n from '@/utils/Helper/i18n';
import { postApi, showToast } from '@/utils';

//Hooks
import { useGridInfo, useDataInfo } from '@/hooks';

//Types
import { DetailProps } from '@/types';

export default function Detail2(props: DetailProps) {
    const { selectData, conditionData, menuInfo, menuExInfo, typeInfo, onClose, onAction, children } = props;

    //Form Code & Path  
    const menu_id = menuInfo[0]?.MENUID;
    const api_path = (view: string) => `/api/${menu_id}_${view}`;
    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    //공통코드
    const type_list = ['ATN_QUITTCD'];

    // Custom Hooks & Store
    const { gridReady, gridInfo, columnInfo, columnJson } = useGridInfo(menu_id);

    //숨김버튼
    const hideButton = ['BTN_SEARCH', 'BTN_DOWNLOAD', 'BTN_NEW', 'BTN_SAVE', 'BTN_PROCESS', 'BTN_PRINT', 'BTN_UPLOAD', 'BTN_REGISTER'];

    //Grid 2 관련 상태
    const [dataList2, setDataList2] = useState<any[]>([]);
    const grid2 = useRef(null);

    //데이터 초기값
    const initData = {
        READONLY: false,
        ATN_QUITT_DATE: new Date(),
        EMPNO: null,
        EMP_NM: null,
        ATN_QUITTCD: null,
        ATN_QUITT_TM: null,
        ACCID_REASON: null,
        NATION_CODE: null,
        BIZ_TRIP_REGN: null,
        TRIP_AREA: null,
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

            // Grid 2 데이터 로드
            SetGrid2(selectData);
        } else {
            setTableData1({ ...initData });
            setDataList2([]);
        }
    }, [selectData]);

    // 2번 그리드 데이터 가져오기 (SEL02)
    async function SetGrid2(data: any) {
        try {
            const response = await postApi(api_path('SEL02'), {
                A_BIZCD: data.BIZCD,
                A_ATN_QUITT_DATE: data.ATN_QUITT_DATE,
                A_EMPNO: data.EMPNO,
                A_ATN_QUITTCD: data.ATN_QUITTCD
            }, menu_id, 'BTN_SEARCH');

            if (response.ErrorCode === 0) {
                setDataList2(response.outds1);
            } else {
                showToast(response.ErrorMsg, 'error', 3000);
            }
        } catch (ex) {
            showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
        }
    }

    //#region 버튼 이벤트
    const handleButtonClick = async (e: any, action: string) => {
        const actionFunc = detailButtonAction[action];
        if (actionFunc) await actionFunc(action);
    };

    const detailButtonAction = {
        //삭제 (DEL01)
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
        BTN_SAVE: async (action) => { },
        BTN_PRINT: async (action) => { },
        BTN_UPLOAD: async (action) => { },
        BTN_PROCESS: async (action) => { },
        BTN_DOWNLOAD: async (action) => { },
        BTN_REGISTER: async (action) => { },
    };
    //#endregion

    //#region 그리드 2 이벤트 (UPD02)
    const gridEventHandlers2 = {
        onSaving: async (e: any) => {
            //DevExtreme 기본 로직 취소
            e.cancel = true;

            //변경사항 없으면 종료
            if (!e.changes.length) {
                return;
            }

            try {
                const batch = e.changes;
                const dataToSend = {
                    JSON_DATA: JSON.stringify(
                        batch.map(item => ({
                            TRANTYPE: item?.type?.toUpperCase(),
                            ...item?.key,
                            ...item?.data,
                            CORCD: selectData?.CORCD,
                            BIZCD: selectData?.BIZCD,
                            ATN_QUITT_DATE: selectData?.ATN_QUITT_DATE,
                            ATN_QUITTCD: selectData?.ATN_QUITTCD
                        }))
                    ),
                };

                const response = await postApi(api_path('UPD02'), dataToSend, menu_id, 'BTN_SAVE');

                if (response.ErrorCode != 0) {
                    showToast(response.ErrorMsg, 'error', 3000);
                    return;
                }

                showToast(response.ErrorMsg, 'success', 3000);
                e.component.cancelEditData();

                // 그리드 새로고침
                SetGrid2(selectData);
            }
            catch (ex) {
                showToast(`에러: ${ex}`, 'error', 3000);
            }
        },
    };
    //#endregion

    return (
        <Loading loading={!gridReady}>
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
                                    <td colSpan={3}>
                                        <SXDateBox
                                            value={tableData1.ATN_QUITT_DATE}
                                            onValueChanged={(e) => handleChange('ATN_QUITT_DATE', e.value)}
                                        />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </form>

                {/* 2번 그리드 영역 - SEL02로 조회, UPD02로 저장 */}
                <div style={{ height: '300px', marginTop: '20px' }}>
                    <SXDataGrid
                        ref={grid2}
                        menu_id={menu_id}
                        grid_id={2}
                        gridInfo={gridInfo}
                        columnInfo={columnInfo}
                        columnJson={columnJson}
                        dataSource={dataList2}
                        menuInfo={menuInfo}
                        typeInfo={typeInfo}
                        {...gridEventHandlers2}
                    />
                </div>

                <DetailFooterArea
                    menu_id={menu_id}
                    menuInfo={menuInfo}
                    menuExInfo={menuExInfo}
                    hideButton={hideButton}
                    onAction={handleButtonClick}
                />
            </div>
        </Loading>
    );
}
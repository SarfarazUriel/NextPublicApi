//**********************************
// Page        : ROLE별 권한정보
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useState, useEffect, useRef } from 'react';

//DevExtreme
import Splitter, { Item } from 'devextreme-react/splitter';

//Components
import { Loading, TitleArea, SearchArea, SearchField } from '@/app/Common';
import { SXDataGrid, SXTreeList, SXSelectBox } from '@/components';

//Utils 
import i18n from '@/utils/Helper/i18n';
import { postApi, fn_downloadMultiExcel, showToast } from '@/utils';

//Hooks
import { useFormInfo, useDataInfo } from '@/hooks';

//Zustand store
import { useTabStore } from '@/store/tabStore';

export default function ZM5130(props: { menu_id: string, params: any }) {
    //Form Code & Path  
    const { menu_id, params } = props;
    const api_path = (view: string) => `/api/${menu_id}_${view}`;

    //숨김버튼
    const hideButton = ['BTN_NEW', 'BTN_SAVE', 'BTN_DELETE'];

    //공통코드 
    const type_list = [];

    //검색조건
    const [conditionData, setConditionData, handleChange] = useDataInfo({
        ROLECD: '',
        POST_DIV: '',
    });

    //그리드 State & ref
    const [dataList1, setDataList1] = useState<any[]>([]);
    const [dataList2, setDataList2] = useState<any[]>([]);
    const grid1 = useRef(null);
    const grid2 = useRef(null);
    const [selectedRowData1, setSelectedRowData1] = useState<Record<string, any>>([]);

    //Custom Hooks & Store     
    const { removeTab } = useTabStore();
    const { loading, menuInfo, menuExInfo, gridInfo, columnInfo, columnJson, typeInfo, glossary, message } = useFormInfo(menu_id, type_list);

    //Mount
    useEffect(() => {
        buttonAction.BTN_SEARCH(buttonAction.BTN_SEARCH.name);
    }, [i18n.language, conditionData]);

    //#region 버튼 이벤트
    const handleButtonClick = async (e: any, action: string, text?: string) => {
        const actionFunc = buttonAction[action];
        if (actionFunc) {
            await actionFunc(action);
        }
    };

    const buttonAction = {
        //조회
        BTN_SEARCH: async (action, isClear = true) => {
            try {
                if (menuInfo[0]?.PERM_SER_YN === 'N') return;

                if (conditionData.ROLECD === '') {
                    return;
                }

                const response1 = await postApi(api_path('SEL01'), {
                    ROLECD: conditionData.ROLECD
                }, menu_id, buttonAction.BTN_SEARCH.name);

                if (response1.ErrorCode === 0) {
                    setDataList1(response1.outds1);
                }
                else {
                    showToast(message(response1.ErrorMsg), 'error', 3000);
                }
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
            }
        },
        //다운로드
        BTN_DOWNLOAD: (action) => {
            if (menuInfo[0]?.PERM_DOWN_YN === 'N') return;

            fn_downloadMultiExcel([grid1.current.instance(), grid2.current.instance()], menu_id);
        },
        //닫기
        BTN_CLOSE: async (action) => {
            removeTab(menu_id);
        },

        BTN_NEW: async (action) => { },
        BTN_SAVE: async (action) => { },
        BTN_DELETE: async (action) => { },
        BTN_PRINT: async (action) => { },
        BTN_UPLOAD: async (action) => { },
        BTN_PROCESS: async (action) => { }
    }
    //#endregion

    //#region 그리드 조회
    const searchGrid2 = async (rowData) => {
        setSelectedRowData1(rowData);

        const response = await postApi(api_path('SEL02'), {
            ROLECD: rowData.ROLECD,
            MENUID: rowData.MENUID
        }, menu_id, buttonAction.BTN_SEARCH.name);

        if (response.ErrorCode === 0) {
            setDataList2(response.outds1);
        }
        else {
            showToast(response.ErrorMsg, 'error', 3000);
        }
    }
    //#endregion

    //#region 그리드 이벤트
    const treeListEventHandlers1 = {
        onCellPrepared: async (e: any) => {
            if (e.column.dataField) {
                const columnName = e.column.dataField;
                if (columnName.startsWith('AUTH_') && columnName != 'AUTH_OPEN_YN') {
                    const baseColumnName = columnName.replace('AUTH_', 'USE_');

                    if (e.rowType == 'data') {
                        if (e.row.data[baseColumnName] != "Y") {
                            e.cellElement.style.pointerEvents = 'none';
                            e.cellElement.style.opacity = '0.3';
                        }
                    }
                }
            }
        },
        onCellClick: async (e: any) => {
            if (e.rowType === 'data') {
                if (e.column.dataField == 'MENUID' || e.column.dataField == 'MENUNM') {
                    await searchGrid2(e.row.data);
                }
            }
        },
        onSaving: async (e: any) => {
            //DevExtreme 기본 로직 취소
            e.cancel = true;

            //변경사항 없으면 종료
            if (!e.changes.length) {
                return;
            }

            //트리리스트 배치그리드 저장
            try {
                const batch = e.changes;

                const findOriginalRow = (key) => {
                    return dataList1.find(item => item.MENUID == key);
                };

                const dataToSend = {
                    JSON_DATA: JSON.stringify(
                        batch.map(item => {
                            let rowData = {
                                TRANTYPE: item.type.toUpperCase(),
                                ROLECD: conditionData.ROLECD,
                            };

                            if (item.type !== 'insert') {
                                const originalRow = findOriginalRow(item.key);
                                Object.assign(rowData, originalRow, item.data);
                            } else {
                                Object.assign(rowData, item.data);
                            }

                            return rowData;
                        })
                    )
                };

                const response = await postApi(api_path('UPD01'), dataToSend, menu_id, buttonAction.BTN_SAVE.name);

                if (response.ErrorCode != 0) {
                    showToast(response.ErrorMsg, 'error', 3000);
                    return;
                }

                //성공메세지
                showToast(response.ErrorMsg, 'success', 3000);
                e.component.cancelEditData();
                buttonAction.BTN_SEARCH(buttonAction.BTN_SEARCH.name);
            }
            catch (ex) {
                showToast(`에러: ${ex}`, 'error', 3000);
            }
        }
    };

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
                            TRANTYPE: item?.type.toUpperCase(),

                            ...(item.type.toUpperCase() !== 'INSERT' && { ...item?.key }),
                            ...item?.data,
                            ROLECD: conditionData.ROLECD,
                        }))
                    )
                };

                const response = await postApi(api_path('UPD02'), dataToSend, menu_id, buttonAction.BTN_SAVE.name);

                if (response.ErrorCode != 0) {
                    showToast(response.ErrorMsg, 'error', 3000);
                    return;
                }

                //성공메세지
                showToast(response.ErrorMsg, 'success', 3000);
                e.component.cancelEditData();
                searchGrid2(selectedRowData1);
            }
            catch (ex) {
                showToast(`에러: ${ex}`, 'error', 3000);
            }
        }
    };
    //#endregion

    return (
        <Loading loading={!loading}>
            {/* 제목 및 버튼 */}
            <TitleArea menu_id={menu_id} menuInfo={menuInfo} menuExInfo={menuExInfo} hideButton={hideButton} onAction={handleButtonClick} />

            <SearchArea>
                <div className="condition-group level-1">
                    <SearchField label={glossary("ROLECD")}>
                        <SXSelectBox value={conditionData.ROLECD} onValueChanged={(e) => handleChange('ROLECD', e.value)} dataSource={typeInfo["ROLECD"]} />
                    </SearchField>
                </div>
            </SearchArea>

            <Splitter
                className='body-container layout-double'
                orientation="horizontal"
            >
                <Item resizable={true} collapsible={true}>
                    <div className='condition'>
                        <SXTreeList
                            ref={grid1}
                            menu_id={menu_id}
                            grid_id={1}
                            gridInfo={gridInfo}
                            columnInfo={columnInfo}
                            columnJson={columnJson}
                            dataSource={dataList1}
                            menuInfo={menuInfo}
                            typeInfo={typeInfo}

                            keyExpr={"MENUID"}
                            parentIdExpr={"UPR_MENUID"}

                            {...treeListEventHandlers1}
                        />
                    </div>
                </Item>

                <Item resizable={true} collapsible={true} size="500px" minSize="500px">
                    <div className='condition' >
                        <div className='grid-title'><img src='image/content/sub_title_bar.png'></img><p>{glossary(`${menu_id}_SUB1`)} </p></div>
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
                </Item>
            </Splitter >
        </Loading >
    );
}

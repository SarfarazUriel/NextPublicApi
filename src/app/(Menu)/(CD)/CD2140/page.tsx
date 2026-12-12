//**********************************
// Page        : 창고코드정보
// Creator     : Lee su hwan
//**********************************

'use client';

//React & Next.js
import React, { useState, useEffect, useRef, useCallback } from 'react';

//DevExtreme
import Splitter, { Item } from 'devextreme-react/splitter';

//Components
import InputForm from './InputForm'
import { Loading, TitleArea, SearchArea, SearchField } from '@/app/Common';
import { SXDataGrid, SXSelectBox, SXPopup } from '@/components';

//Utils 
import i18n from '@/utils/Helper/i18n';
import { postApi, fn_downloadMultiExcel, showToast } from '@/utils';

//Hooks 
import { useFormInfo, useDataInfo } from '@/hooks';

//Zustand store
import { useTabStore } from '@/store/tabStore';
import { useAuthStore } from '@/store/authStore';

export default function CD2140(props: { menu_id: string, params: any }) {

    //Form Code & Path  
    const { menu_id, params } = props;
    const api_path = (view: string) => `/api/${menu_id}_${view}`;

    //숨김버튼
    const hideButton = ['BTN_DELETE'];

    //공통코드 
    const type_list = ['WRHS_TYP'];

    // 검색조건 
    const [conditionData, setConditionData, handleChange] = useDataInfo({
        BIZCD: useAuthStore.getState()?.userInfo?.[0]?.BIZCD ?? ""
    });

    // 그리드 상태
    const [dataList1, setDataList1] = useState<any[]>([]);
    const [dataList2, setDataList2] = useState<any[]>([]);
    const grid1 = useRef(null);
    const grid2 = useRef(null);
    const [selectedRowData, setSelectedRowData] = useState<Record<string, any>>({});
    const [childData, setChildData] = useState<Record<string, any>>({});

    // Custom Hooks & Store
    const { removeTab } = useTabStore();
    const { loading, menuInfo, menuExInfo, gridInfo, columnInfo, columnJson, typeInfo, glossary, message } = useFormInfo(menu_id, type_list);

    //Mount & 검색조건 변경시 자동 조회
    useEffect(() => {
        buttonAction.BTN_SEARCH(buttonAction.BTN_SEARCH.name);
    }, [i18n.language, conditionData]);


    //InputForm 데이터 입력 이벤트 
    const handleChildData = useCallback((data) => {
        setChildData(data);
    }, []);

    const handleRefresh = useCallback(() => {
        buttonAction.BTN_SEARCH(buttonAction.BTN_SEARCH.name, false);
    }, []);

    //#region 버튼 이벤트
    const handleButtonClick = async (e: any, action: string) => {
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

                const response = await postApi(api_path('SEL01'), {}, menu_id, action);

                if (response.ErrorCode === 0) {
                    setDataList1(response.outds1);

                    if (isClear) {
                        setSelectedRowData({});
                        setDataList2([]);
                    }
                }
                else {
                    showToast(response.ErrorMsg, 'error', 3000);
                }
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
            }
        },
        //신규
        BTN_NEW: async (action) => {
            if (menuInfo[0]?.PERM_NEW_YN === 'N') return;

            setSelectedRowData({});
            setDataList2([]);
        },
        //다운로드
        BTN_DOWNLOAD: (action) => {
            if (menuInfo[0]?.PERM_NEW_YN === 'N') return;

            fn_downloadMultiExcel([grid1.current.instance(), grid2.current.instance()], menu_id);
        },
        //저장
        BTN_SAVE: async (action) => {
            try {
                if (menuInfo[0]?.PERM_SER_YN === 'N') return;

                const response = await postApi(api_path('UPD01'), childData, menu_id, action);

                if (response.ErrorCode === 0) {
                    showToast(message(response.ErrorMsg), 'success', 3000);
                    buttonAction.BTN_SEARCH(buttonAction.BTN_SEARCH.name, false);
                    gridEventHandlers1.onCellClick({ rowType: 'data', row: { data: childData } });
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
            removeTab(menu_id);
        },
        BTN_DELETE: async (action) => { },
        BTN_PRINT: async (action) => { },
        BTN_UPLOAD: async (action) => { },
        BTN_PROCESS: async (action) => { },
    };
    //#endregion

    // 2번 그리드 데이터 가져오기
    async function SetGrid2(e: any) {
        const response = await postApi(api_path('SEL02'), {
            CORCD: e.CORCD,
            BIZCD: e.BIZCD,
            WAR_CD: e.WAR_CD
        }, menu_id, buttonAction.BTN_SEARCH.name);

        if (response.ErrorCode === 0) {
            setDataList2(response.outds1);
        }
        else {
            showToast(response.ErrorMsg, 'error', 3000);
        }
    }

    //#region 그리드 이벤트
    const gridEventHandlers1 = {
        onCellClick: async (e: any) => {
            if (e.rowType === 'data') {
                setSelectedRowData(e.row.data);

                SetGrid2(e.row.data);
            }
        },
        onRowRemoved: async (e: any) => {
            try {
                const response = await postApi(api_path('DEL01'), e.data, menu_id, buttonAction.BTN_DELETE.name);

                if (response.ErrorCode === 0) {
                    showToast(message(response.ErrorMsg), 'success', 3000);
                    buttonAction.BTN_SEARCH(buttonAction.BTN_SEARCH.name);
                }
                else {
                    showToast(response.ErrorMsg, 'error', 3000);
                }
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
            }
        },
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
                            TRANTYPE: item?.type?.toUpperCase(),
                            ...item?.key,
                            ...item?.data,
                            BIZCD: selectedRowData?.BIZCD,
                            WAR_CD: selectedRowData?.WAR_CD
                        }))
                    ),
                };

                const response = await postApi(api_path('UPD02'), dataToSend, menu_id, buttonAction.BTN_DELETE.name);

                if (response.ErrorCode != 0) {
                    showToast(response.ErrorMsg, 'error', 3000);
                    return;
                }

                showToast(response.ErrorMsg, 'success', 3000);
                e.component.cancelEditData();

                gridEventHandlers1.onCellClick({ rowType: 'data', row: { data: childData } });
            }
            catch (ex) {
                showToast(`에러: ${ex}`, 'error', 3000);
            }
        },
    };
    //#endregion

    return (
        <Loading loading={!loading}>
            {/* 제목 및 버튼 */}
            <TitleArea menu_id={menu_id} menuInfo={menuInfo} menuExInfo={menuExInfo} hideButton={hideButton} onAction={handleButtonClick} />

            {/* 검색조건 */}
            <SearchArea>
                <div className="condition-group level-1">
                    <SearchField label={glossary("BIZCD")}>
                        <SXSelectBox
                            value={conditionData.BIZCD}
                            onValueChanged={(e) => handleChange('BIZCD', e.value)}
                            dataSource={typeInfo?.["BIZCD"]}
                            read={useAuthStore.getState()?.userInfo?.[0]?.ADMIN_YN == 'Y' ? 'N' : 'Y'}
                            clear={'N'}
                        />
                    </SearchField>
                </div>
            </SearchArea>

            <Splitter className="body-container layout-double" orientation="horizontal">
                {/* 1번 그리드 */}
                <Item resizable={true} collapsible={true}>
                    <SXDataGrid
                        ref={grid1}
                        menu_id={menu_id}
                        grid_id={1}
                        gridInfo={gridInfo}
                        columnInfo={columnInfo}
                        columnJson={columnJson}
                        dataSource={dataList1}
                        menuInfo={menuInfo}
                        typeInfo={typeInfo}

                        {...gridEventHandlers1}
                    />
                </Item>

                <Item resizable={true} collapsible={true} size="450px" minSize="450px">
                    <div style={{ height: '350px' }}>
                        <InputForm
                            selectData={selectedRowData}
                            conditionData={conditionData}
                            menuInfo={menuInfo}
                            typeInfo={typeInfo}
                            onDataChange={handleChildData}
                        />
                    </div>

                    {/* 2번 그리드 영역 */}
                    <div style={{ height: 'calc(100% - 350px)' }}>
                        <div className="condition">
                            <div>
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

                                    disabled={!(selectedRowData && Object.keys(selectedRowData).length > 0)}

                                    {...gridEventHandlers2}
                                />
                            </div>
                        </div>
                    </div>
                </Item>
            </Splitter>
        </Loading >
    );
}

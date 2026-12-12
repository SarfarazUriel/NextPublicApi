//**********************************
// Page        : 설비정보
// Creator     : Lee su hwan
//**********************************

'use client';

//React & Next.js
import React, { useState, useEffect, useRef } from 'react';

//Components
import Detail from './Detail';
import { Loading, TitleArea, SearchArea, SearchField } from '@/app/Common';
import { SXDataGrid, SXSelectBox, SXPopup, SXTextBox } from '@/components';

//Utils 
import { postApi, fn_downloadMultiExcel, showToast } from '@/utils';

//Hooks 
import { useFormInfo, useDataInfo } from '@/hooks';

//Zustand store
import { useTabStore } from '@/store/tabStore';
import { useAuthStore } from '@/store/authStore';

export default function CD2150(props: { menu_id: string, params: any }) {

    //Form Code & Path  
    const { menu_id, params } = props;
    const api_path = (view: string) => `/api/${menu_id}_${view}`;

    //숨김버튼
    const hideButton = ['BTN_SAVE', 'BTN_DELETE'];

    //공통코드 
    const type_list = [];

    // 검색조건
    const [conditionData, setConditionData, handleChange] = useDataInfo({
        BIZCD: useAuthStore.getState()?.userInfo?.[0]?.BIZCD ?? "",
        EQP_NM: "",
    });

    //그리드 State & ref
    const [dataList1, setDataList1] = useState<any[]>([]);
    const [dataList2, setDataList2] = useState<any[]>([]);
    const [dataList3, setDataList3] = useState<any[]>([]);
    const grid1 = useRef(null);
    const grid2 = useRef(null);
    const grid3 = useRef(null);
    const [selectedRowData, setSelectedRowData] = useState<Record<string, any>>({});

    //팝업 State
    const [showDetail1, setShowDetail1] = useState(false);

    // Custom Hooks & Store
    const { removeTab } = useTabStore();
    const { loading, menuInfo, menuExInfo, gridInfo, columnInfo, columnJson, typeInfo, glossary, message } = useFormInfo(menu_id, type_list);

    //Mount & 검색조건 변경시 자동 조회
    useEffect(() => {
        buttonAction.BTN_SEARCH(buttonAction.BTN_SEARCH.name);
    }, [conditionData]);

    //#region 버튼 이벤트
    const handleButtonClick = async (e: any, action: string) => {
        const actionFunc = buttonAction[action];
        if (actionFunc) {
            await actionFunc(action);
        }
    };

    const buttonAction = {
        //조회
        BTN_SEARCH: async (action: string, isClear = true) => {
            try {
                if (menuInfo?.[0]?.PERM_SER_YN === 'N') return;

                const response = await postApi(api_path('SEL01'), {
                    BIZCD: conditionData.BIZCD,
                    EQP_NM: conditionData.EQP_NM,
                }, menu_id, action);

                if (response.ErrorCode === 0) {
                    setDataList1(response.outds1);
                    if (isClear) {
                        setDataList2([]);
                        setDataList3([]);
                        setSelectedRowData({});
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
            setDataList3([]);
            setShowDetail1(true);
        },
        //다운로드
        BTN_DOWNLOAD: (action) => {
            if (menuInfo[0]?.PERM_NEW_YN === 'N') return;

            fn_downloadMultiExcel([
                grid1.current.instance(),
                grid2.current.instance(),
                grid3.current.instance()
            ], menu_id);
        },
        BTN_CLOSE: async (action) => {
            removeTab(menu_id);
        },
        BTN_SAVE: async (action) => { },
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
            EQP_CD: e.EQP_CD,
        }, menu_id, buttonAction.BTN_SEARCH.name);

        if (response.ErrorCode === 0) {
            setDataList2(response.outds1);
        }
        else {
            showToast(response.ErrorMsg, 'error', 3000);
        }
    }

    // 3번 그리드 데이터 가져오기
    async function SetGrid3(e: any) {
        const response = await postApi(api_path('SEL03'), {
            CORCD: e.CORCD,
            BIZCD: e.BIZCD,
            EQP_CD: e.EQP_CD,
        }, menu_id, buttonAction.BTN_SEARCH.name);

        if (response.ErrorCode === 0) {
            setDataList3(response.outds1);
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
                SetGrid3(e.row.data);
            }
        },
        onRowDblClick: async (e: any) => {
            setSelectedRowData(e.data);

            setShowDetail1(true);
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
            e.cancel = true;
            if (!e.changes.length) {
                return;
            }

            try {
                const batch = e.changes;
                const dataToSend = {
                    BIZCD: selectedRowData?.BIZCD,
                    EQP_CD: selectedRowData?.EQP_CD,
                    JSON_DATA: JSON.stringify(
                        batch.map(item => ({
                            TRANTYPE: item?.type?.toUpperCase(),
                            ...item?.key,
                            ...item?.data,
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

                SetGrid2(selectedRowData);
            }
            catch (ex) {
                showToast(`에러: ${ex}`, 'error', 3000);
            }
        },
    };

    const gridEventHandlers3 = {
        onSaving: async (e: any) => {
            e.cancel = true;
            if (!e.changes.length) {
                return;
            }

            try {
                const batch = e.changes;
                const dataToSend = {
                    BIZCD: selectedRowData?.BIZCD,
                    EQP_CD: selectedRowData?.EQP_CD,
                    JSON_DATA: JSON.stringify(
                        batch.map(item => ({
                            TRANTYPE: item?.type?.toUpperCase(),
                            ...item?.key,
                            ...item?.data,
                        }))
                    ),
                };

                const response = await postApi(api_path('UPD03'), dataToSend, menu_id, buttonAction.BTN_DELETE.name);
                if (response.ErrorCode != 0) {
                    showToast(response.ErrorMsg, 'error', 3000);
                    return;
                }

                showToast(response.ErrorMsg, 'success', 3000);
                e.component.cancelEditData();
                SetGrid3(selectedRowData);
            } catch (ex) {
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

                    <SearchField label={glossary("EQP_NM")}>
                        <SXTextBox
                            value={conditionData.EQP_NM}
                            onValueChanged={(e) => handleChange('EQP_NM', e.value)}
                        />
                    </SearchField>
                </div>
            </SearchArea>

            {/* 1번 그리드 */}
            <div className='condition' style={{ height: '440px' }}>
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

                    fixedHeight={"440px"}

                    {...gridEventHandlers1}
                />
            </div>

            <div className='body-container' style={{ display: 'flex', gap: '10px', height: 'calc(100% - 370px)' }}>
                {/* 2번 그리드 */}
                <div className='condition'>
                    <div style={{ flex: 1 }}>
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

                            disabled={!(selectedRowData && Object.keys(selectedRowData).length > 0)}

                            {...gridEventHandlers2}
                        />
                    </div>
                </div>

                {/* 3번 그리드 */}
                <div className='condition'>
                    <div className='grid-title'><img src='image/content/sub_title_bar.png'></img><p>{glossary(`${menu_id}_SUB2`)} </p></div>
                    <div style={{ flex: 1 }}>
                        <SXDataGrid
                            ref={grid3}
                            menu_id={menu_id}
                            grid_id={3}
                            gridInfo={gridInfo}
                            columnInfo={columnInfo}
                            columnJson={columnJson}
                            dataSource={dataList3}
                            menuInfo={menuInfo}
                            typeInfo={typeInfo}

                            disabled={!(selectedRowData && Object.keys(selectedRowData).length > 0)}

                            {...gridEventHandlers3}
                        />
                    </div>
                </div>
            </div>

            {/* 상세화면 팝업 */}
            {showDetail1 && (
                <SXPopup
                    title={menuInfo?.[0]?.MENUNM}
                    width={700}
                    height={670}
                    visible={showDetail1}
                    onHiding={() => setShowDetail1(false)}
                >
                    <Detail
                        selectData={selectedRowData}
                        conditionData={conditionData}
                        menuInfo={menuInfo}
                        menuExInfo={menuExInfo}
                        typeInfo={typeInfo}
                        onClose={() => setShowDetail1(false)}
                        onAction={handleButtonClick}
                    />
                </SXPopup>
            )}
        </Loading >
    );
}
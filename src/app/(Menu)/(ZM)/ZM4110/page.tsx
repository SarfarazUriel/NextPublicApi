//**********************************
// Page        : 메뉴정보
// Creator     : Lim
//**********************************

'use client';

//React & Next.js
import React, { useState, useEffect, useRef } from 'react';

//Components
import InputForm from './InputForm'
import { Loading, TitleArea, SearchArea, SearchField } from '@/app/Common';
import { SXDataGrid, SXSelectBox, SXTreeList } from '@/components';

//Utils 
import i18n from '@/utils/Helper/i18n';
import { postApi, fn_downloadMultiExcel, showToast } from '@/utils';

//Hooks
import { useFormInfo, useDataInfo } from '@/hooks';

//Zustand store
import { useTabStore } from '@/store/tabStore';

export default function ZM4110(props: { menu_id: string, params: any }) {
    //Form Code & Path  
    const { menu_id, params } = props;
    const api_path = (view: string) => `/api/${menu_id}_${view}`;

    //숨김버튼
    const hideButton = ['BTN_DELETE'];

    //공통코드 
    const type_list = ["MENU_TYPE"];

    //검색조건
    const [conditionData, setConditionData, handleChange] = useDataInfo({
        SYSCD: process.env.NEXT_PUBLIC_API_SYSTEM_CODE,
        UPR_MENUID: "",
    });

    //그리드 State & ref
    const [dataList1, setDataList1] = useState<any[]>([]);
    const [dataList2, setDataList2] = useState<any[]>([]);
    const grid1 = useRef(null);
    const grid2 = useRef(null);
    const [selectedRowData, setSelectedRowData] = useState<Record<string, any>>([]);
    const [selectedRowData2, setSelectedRowData2] = useState<Record<string, any>>([]);

    const [childData, setChildData] = useState<Record<string, any>>([]);

    //Custom Hooks & Store     
    const { removeTab } = useTabStore();
    const { loading, menuInfo, menuExInfo, gridInfo, columnInfo, columnJson, typeInfo, glossary, message } = useFormInfo(menu_id, type_list);

    //Mount
    useEffect(() => {
        buttonAction.BTN_SEARCH(buttonAction.BTN_SEARCH.name);
    }, [i18n.language, conditionData]);

    //InputForm 데이터 입력 이벤트 
    const handleChildData = (data) => {
        setChildData(data);
    };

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

                const response = await postApi(api_path('SEL01'), {
                    SYSCD: conditionData.SYSCD
                }, menu_id, action);

                if (response.ErrorCode === 0) {
                    setDataList1(response.outds1);

                    if (isClear) {
                        setDataList2([]);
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

            setDataList2([]);
            setSelectedRowData({});
        },
        //다운로드
        BTN_DOWNLOAD: (action) => {
            if (menuInfo[0]?.PERM_DOWN_YN === 'N') return;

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
        BTN_PROCESS: async (action) => { }
    }
    //#endregion

    async function SetGrid2(e: any) {
        const response = await postApi(api_path('SEL02'), {
            SYSCD: conditionData.SYSCD,
            MENUID: e.MENUID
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

                            TRANTYPE: item?.type.toUpperCase(),

                            ...(item.type.toUpperCase() !== 'INSERT' && { ...item?.key }),
                            ...item?.data,
                            //...selectedRowData,
                            MENUID: selectedRowData.MENUID,
                        }))
                    )
                };


                const response = await postApi(api_path('UPD02'), dataToSend, menu_id, buttonAction.BTN_DELETE.name);

                if (response.ErrorCode != 0) {
                    showToast(response.ErrorMsg, 'error', 3000);
                    return;
                }

                e.component.cancelEditData();
                gridEventHandlers1.onCellClick({ rowType: 'data', row: { data: childData } });

                showToast(response.ErrorMsg, 'success', 3000);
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

            {/* 검색조건 */}
            <SearchArea>
                <div className="condition-group level-1">
                    <SearchField label={glossary("SYSCD")}>
                        <SXSelectBox value={conditionData.SYSCD} onValueChanged={(e) => handleChange('SYSCD', e.value)} dataSource={typeInfo["SYSCD"]} />
                    </SearchField>
                </div>
            </SearchArea>

            {/* 그리드 */}
            <div className='condition' style={{ height: '370px' }}>
                <div className='condition' >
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
                        height={"370"}

                        keyExpr={"MENUID"}
                        parentIdExpr={"UPR_MENUID"}

                        {...gridEventHandlers1}
                    />
                </div>

                <div className='body-container layout-double' >
                    {/* 입력란 & 그리드 */}
                    <div style={{ width: '620px' }}>
                        <InputForm
                            selectData={selectedRowData}
                            conditionData={conditionData}
                            typeInfo={typeInfo}
                            menuInfo={menuInfo}
                            onDataChange={handleChildData}
                        />
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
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

                                disabled={selectedRowData && Object.keys(selectedRowData).length == 0}

                                {...gridEventHandlers2}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </Loading >
    );
}

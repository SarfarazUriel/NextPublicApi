//**********************************
// Page        : 사용자정보
// Creator     : Choi Sung il 
//**********************************

'use client';

//React & Next.js
import React, { useState, useEffect, useRef } from 'react';

//Components
import InputForm from './InputForm'
import { Loading, TitleArea, SearchArea, PopupExcel } from '@/app/Common';
import { SXDataGrid, SXPopup, SXButton } from '@/components';

//Utils 
import i18n from '@/utils/Helper/i18n';
import { postApi, fn_downloadMultiExcel, showToast, fn_downloadExcel } from '@/utils';

//Hooks
import { useFormInfo, useDataInfo } from '@/hooks';

//Zustand store
import { useTabStore } from '@/store/tabStore';

export default function ZM5110(props: { menu_id: string, params: any }) {
    //Form Code & Path  
    const { menu_id, params } = props;
    const api_path = (view: string) => `/api/${menu_id}_${view}`;

    //숨김버튼
    const hideButton = ['BTN_DELETE'];

    //공통코드 
    const type_list = [];

    //검색조건
    const [conditionData, setConditionData, handleChange] = useDataInfo({});

    //그리드 State & ref
    const fixedHeight = 280;        //InputForm 고정높이
    const [dataList1, setDataList1] = useState<any[]>([]);
    const [dataList2, setDataList2] = useState<any[]>([]);
    const grid1 = useRef(null);
    const grid2 = useRef(null);
    const [selectedRowData, setSelectedRowData] = useState<Record<string, any>>([]);
    const [childData, setChildData] = useState<Record<string, any>>([]);

    //팝업 State
    const [showExcel1, setShowExcel1] = useState(false);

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

                const response = await postApi(api_path('SEL01'), {}, menu_id, action);

                if (response.ErrorCode === 0) {
                    setDataList1(response.outds1);

                    if (isClear) {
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
        },
        //다운로드
        BTN_DOWNLOAD: (action) => {
            if (menuInfo[0]?.PERM_DOWN_YN === 'N') return;

            fn_downloadExcel(grid1.current.instance(), menu_id);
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
        //비밀번호 초기화
        BTN_PWDCLEAR: async (action) => {
            try {
                if (menuInfo[0]?.PERM_SER_YN === 'N') return;

                const response = await postApi(api_path('UPD02'), childData, menu_id, action);

                if (response.ErrorCode === 0) {
                    showToast(message(response.ErrorMsg), 'success', 3000);
                }
                else {
                    showToast(response.ErrorMsg, 'error', 3000);
                }
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
            }
        },
        //엑셀 업로드
        BTN_UPLOAD: async (action) => {
            try {
                if (menuInfo[0]?.PERM_UP_YN === 'N') return;

                setShowExcel1(true);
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
        BTN_PROCESS: async (action) => { }
    }
    //#endregion

    //#region 그리드 이벤트
    async function SetGrid2(e: any) {
        const response = await postApi(api_path('SEL02'), {
            USERID: e.USERID,
        }, menu_id, buttonAction.BTN_SEARCH.name);

        if (response.ErrorCode === 0) {
            setDataList2(response.outds1);
        }
        else {
            showToast(response.ErrorMsg, 'error', 3000);
        }
    }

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
                            USERID: selectedRowData.USERID,
                        }))
                    )
                };


                const response = await postApi(api_path('UPD03'), dataToSend, menu_id, buttonAction.BTN_SAVE.name);

                if (response.ErrorCode != 0) {
                    showToast(response.ErrorMsg, 'error', 3000);
                    return;
                }

                //성공메세지
                showToast(response.ErrorMsg, 'success', 3000);
                e.component.cancelEditData();

                SetGrid2(childData);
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

            <div className='body-container'>
                {/* 그리드 */}
                <div className='condition' style={{ height: `calc(100% - ${fixedHeight}px) ` }}>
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
                        fixedBottomHeight={fixedHeight + 10}

                        {...gridEventHandlers1}
                    />
                </div>

                <div className='body-container layout-double' style={{ height: fixedHeight, marginTop: '5px' }}>
                    <div style={{ width: "800" }}>
                        <InputForm
                            selectData={selectedRowData}
                            conditionData={conditionData}
                            menuInfo={menuInfo}
                            typeInfo={typeInfo}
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

                                height={280}
                                {...gridEventHandlers2}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* 상세화면 팝업 */}
            {showExcel1 && (
                <SXPopup
                    title={menuInfo[0].MENUNM}
                    width={1200}
                    height={600}
                    visible={showExcel1}
                    onHiding={() => setShowExcel1(false)}
                >
                    <PopupExcel
                        menuInfo={menuInfo}
                        grid_id={3}
                        gridHeight={480}
                        keyValue={['USERID']}
                        excelCheckUrl={api_path('EXCEL_CHK01')}
                        excelSaveUrl={api_path('EXCEL_UPD01')}

                        onClose={() => {
                            setShowExcel1(false)
                            buttonAction.BTN_SEARCH(buttonAction.BTN_SEARCH.name);
                        }}
                    />
                </SXPopup>
            )}
        </Loading>
    );
}


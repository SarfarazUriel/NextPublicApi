//**********************************
// Page        : 학습용 테스트페이지 
// Creator     : LIM
//**********************************

'use client';

//React & Next.js
import React, { useState, useEffect, useRef } from 'react';

//Components
import Detail from './Detail'
import { Loading, TitleArea, SearchArea, SearchField } from '@/app/Common';
import { SXDataGrid, SXDateRangeBox, SXPopup } from '@/components';

//Utils 
import i18n from '@/utils/Helper/i18n';
import { postApi, fn_downloadExcel, showToast } from '@/utils';

//Hooks
import { useFormInfo, useDataInfo } from '@/hooks';

//Zustand store
import { useTabStore } from '@/store/tabStore';
import { fn_dateNow, fn_stringFirstMonthDay, fn_stringLastMonthDay } from '@/utils/Helper/dateFormat';


export default function ZM7110(props: { menu_id: string, params: any }) {

    //Form Code & Path  
    const { menu_id, params } = props;
    const api_path = (view: string) => `/api/${menu_id}_${view}`;

    //숨김버튼
    const hideButton = ['BTN_SAVE', 'BTN_DELETE'];

    //공통코드 
    const type_list = ['CORCD', 'BIZCD', 'LINE_DIV', 'LANG_CD', 'POST_DIV'];

    //검색조건
    const [conditionData, setConditionData, handleChange] = useDataInfo({
        STA_DATE: fn_stringFirstMonthDay(fn_dateNow()),
        END_DATE: fn_stringLastMonthDay(fn_dateNow()),
    });

    //그리드 State & ref
    const [dataList1, setDataList1] = useState<any[]>([]);
    const [selectedRowData, setSelectedRowData] = useState<Record<string, any>>(null);
    const grid1 = useRef(null);

    //팝업 State
    const [showDetail1, setShowDetail1] = useState(false);

    //Custom Hooks & Store     
    const { removeTab } = useTabStore();
    const { loading, menuInfo, menuExInfo, gridInfo, columnInfo, columnJson, typeInfo, glossary, message } = useFormInfo(menu_id, type_list);

    //Mount
    useEffect(() => {
        buttonAction.BTN_SEARCH(buttonAction.BTN_SEARCH.name);
    }, [i18n.language, conditionData]);

    //버튼 클릭 이벤트 
    const handleButtonClick = async (e: any, action: string, text?: string) => {
        const actionFunc = buttonAction[action];
        if (actionFunc) {
            await actionFunc(action);
        }
    };

    const buttonAction = {
        BTN_SEARCH: async (action) => {
            try {
                if (menuInfo[0]?.PERM_SER_YN === 'N') return;

                const response = await postApi(api_path('SEL01'), {
                    A_STA_DATE: conditionData.STA_DATE,
                    A_END_DATE: conditionData.END_DATE
                }, menu_id, action);

                if (response.ErrorCode === 0) {
                    setDataList1(response.outds1);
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
            setShowDetail1(true);
        },
        //다운로드
        BTN_DOWNLOAD: (action) => {
            if (menuInfo[0]?.PERM_DOWN_YN === 'N') return;

            fn_downloadExcel(grid1.current.instance(), menu_id);
        },
        //닫기
        BTN_CLOSE: async (action) => {
            removeTab(menu_id);
        },

        BTN_SAVE: async (action) => { },
        BTN_DELETE: async (action) => { },
        BTN_PRINT: async (action) => { },
        BTN_UPLOAD: async (action) => { },
        BTN_PROCESS: async (action) => { }
    }

    //그리드 이벤트
    const gridEventHandlers = {
        onRowDblClick: (e: any) => {
            console.log('onRowDblClick', e.data);

            setSelectedRowData(e.data);
            setShowDetail1(true);
        },
        onRowRemoved: async (e: any) => {
            try {
                const response = await postApi(api_path('DEL01'), e.data, menu_id, 'BTN_DELETE');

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
        onRowPrepared: (e: any) => {
            if (e.rowType === 'data') {
                const popYN = e.data.POPUP_YN;

                if (popYN === 'Y') {
                    e.rowElement.style.fontWeight = "bold";
                }
            }
        }
    };

    return (
        <Loading loading={!loading}>
            {/* 제목 및 버튼 */}
            <TitleArea menu_id={menu_id} menuInfo={menuInfo} menuExInfo={menuExInfo} hideButton={hideButton} onAction={handleButtonClick} />

            {/* 검색조건 */}
            <SearchArea>
                <div className="condition-group level-1 custom-width">
                    <SearchField label={glossary("POST_DATE")}  >
                        <SXDateRangeBox
                            value={[conditionData.STA_DATE, conditionData.END_DATE]}
                            onValueChanged={(e) => {
                                const [POST_BEG_DATE, POST_END_DATE] = e.value;

                                handleChange('STA_DATE', POST_BEG_DATE);
                                handleChange('END_DATE', POST_END_DATE);
                            }}
                        />
                    </SearchField>
                </div>
            </SearchArea>

            {/* 그리드 */}
            <div className='body-container'>
                <div className='condition'>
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

                        {...gridEventHandlers}

                    />
                </div>
            </div>

            {/* 상세화면 팝업 */}
            {showDetail1 && (
                <SXPopup
                    title={menuInfo[0].MENUNM}
                    width={1000}
                    height={900}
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
        </Loading>
    );
}

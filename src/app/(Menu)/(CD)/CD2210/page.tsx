//**********************************
// Page        : 제품P/NO관리
// Creator     : Kwon Ga ryeong
//**********************************
'use client';

//React & Next.js
import React, { useState, useEffect, useRef } from 'react';

//Components
import Detail from './Detail'
import { Loading, TitleArea, SearchArea, SearchField } from '@/app/Common';
import { SXDataGrid, SXPopup, SXSelectBox, SXTextBox } from '@/components';

//Utils 
import i18n from '@/utils/Helper/i18n';
import { postApi, fn_downloadExcel, showToast } from '@/utils';

//Hooks
import { useFormInfo, useDataInfo } from '@/hooks';

//Zustand store
import { useTabStore } from '@/store/tabStore';
import { useAuthStore } from '@/store/authStore';

export default function CD2210(props: { menu_id: string, params: any }) {

    //Form Code & Path  
    const { menu_id, params } = props;
    const api_path = (view: string) => `/api/${menu_id}_${view}`;

    //숨김버튼
    const hideButton = ['BTN_SAVE', 'BTN_DELETE'];

    //공통코드 
    const type_list = ['VIN_CD', 'PART_NO', 'LINE_CD', 'CUST_CD', 'PROD_DIV', 'MIP_YN', 'VIN_CD', 'APP_PART', 'ITEM_CD', 'POS_CD', 'PACK_UNIT', 'PAL_PACK', 'PASS_DIV', 'SEQ_DIV'];

    //검색조건
    const [conditionData, setConditionData, handleChange] = useDataInfo({
        BIZCD: useAuthStore.getState()?.userInfo?.[0]?.BIZCD ?? "",
        VIN_CD: "",
        PART_NO: "",
        LINE_CD: "",
        CUST_CD: ""
    });

    //그리드 State & ref
    const [dataList1, setDataList1] = useState<any[]>([]);
    const grid1 = useRef(null);
    const [selectedRowData, setSelectedRowData] = useState<Record<string, any>>([]);

    //팝업 State
    const [showDetail1, setShowDetail1] = useState(false);

    //Custom Hooks & Store     
    const { removeTab } = useTabStore();
    const { loading, menuInfo, menuExInfo, gridInfo, columnInfo, columnJson, typeInfo, glossary, message } = useFormInfo(menu_id, type_list);

    //Mount & 검색조건 변경시 조회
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

                const response = await postApi(api_path('SEL01'), {
                    BIZCD: conditionData.BIZCD,
                    VIN_CD: conditionData.VIN_CD,
                    PART_NO: conditionData.PART_NO,
                    LINE_CD: conditionData.LINE_CD,
                    CUST_CD: conditionData.CUST_CD,
                }, menu_id, action);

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
    //#endregion

    //#region 그리드 이벤트
    const gridEventHandlers = {
        onRowDblClick: (e: any) => {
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
    //#endregion

    return (
        <Loading loading={!loading}>
            {/* 제목 및 버튼 */}
            <TitleArea menu_id={menu_id} menuInfo={menuInfo} menuExInfo={menuExInfo} hideButton={hideButton} onAction={handleButtonClick} />

            <SearchArea>
                <div className="condition-group level-1">
                    <SearchField label={glossary("BIZCD")}>
                        <SXSelectBox
                            value={conditionData.BIZCD}
                            onValueChanged={(e) => handleChange('BIZCD', e.value)}
                            dataSource={typeInfo["BIZCD"]}
                            read={useAuthStore.getState()?.userInfo?.[0]?.ADMIN_YN == 'Y' ? 'N' : 'Y'}
                            clear={'N'}
                        />
                    </SearchField>

                    <SearchField label={glossary("VIN_CD")}>
                        <SXSelectBox
                            value={conditionData.VIN_CD}
                            onValueChanged={(e) => handleChange('VIN_CD', e.value)}
                            dataSource={typeInfo["VIN_CD"]}
                        />
                    </SearchField>

                    <SearchField label={glossary("PART_NO")}>
                        <SXTextBox
                            value={conditionData.PART_NO}
                            onValueChanged={(e) => handleChange('PART_NO', e.value)}
                        />
                    </SearchField>

                    <SearchField label={glossary("LINE_CD")}>
                        <SXTextBox
                            value={conditionData.LINE_CD}
                            onValueChanged={(e) => handleChange('LINE_CD', e.value)}
                        />
                    </SearchField>

                    <SearchField label={glossary("CUST_CD")}>
                        <SXTextBox
                            value={conditionData.CUST_CD}
                            onValueChanged={(e) => handleChange('CUST_CD', e.value)}
                        />
                    </SearchField>
                </div>
            </SearchArea>

            <div className='body-container'>
                {/* 그리드 */}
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
                    width={700}
                    height={780}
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

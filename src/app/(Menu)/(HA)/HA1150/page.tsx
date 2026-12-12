//**********************************
// Page        : 개인정보등록
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useState, useEffect, useRef, useMemo } from 'react';

//DevExtreme
import Splitter, { Item } from 'devextreme-react/splitter';

//Components
import { Tab1, Tab2 } from '@/app/(Menu)/(HA)/HA1150/Tab';
import { Loading, TitleArea, SearchArea, SearchField } from '@/app/Common';
import { SXDataGrid, SXPopup, SXSelectBox, SXTextBox, SXCheckBox, SXTabPanel } from '@/components';

//Utils 
import i18n from '@/utils/Helper/i18n';
import { postApi, fn_downloadExcel, showToast } from '@/utils';

//Hooks
import { useFormInfo, useDataInfo } from '@/hooks';

//Zustand store
import { useTabStore } from '@/store/tabStore';
import { useAuthStore } from '@/store/authStore';

export default function HA1150(props: { menu_id: string, params: any }) {

    //Form Code & Path  
    const { menu_id, params } = props;
    const api_path = (view: string) => `/api/${menu_id}_${view}`;

    //숨김버튼
    const hideButton = ['BTN_SAVE', 'BTN_DELETE', 'BTN_NEW'];

    //공통코드 
    const type_list = [];

    //검색조건
    const [conditionData, setConditionData, handleChange] = useDataInfo({
        CORCD: useAuthStore.getState()?.userInfo?.[0]?.CORCD ?? "",
        BIZCD: useAuthStore.getState()?.userInfo?.[0]?.BIZCD ?? "",
        DEPT_CD: "",
        RETIRE_YN: "N",
    });

    //그리드 State & ref
    const [dataList1, setDataList1] = useState<any[]>([]);
    const grid1 = useRef(null);
    const [selectedRowData, setSelectedRowData] = useState<Record<string, any>>([]);

    //Custom Hooks & Store     
    const { removeTab } = useTabStore();
    const { loading, menuInfo, menuExInfo, gridInfo, columnInfo, columnJson, typeInfo, glossary, message } = useFormInfo(menu_id, type_list);
    const formInfoProps = useMemo(() => ({
        menuInfo,
        menuExInfo,
        gridInfo,
        columnInfo,
        columnJson,
        typeInfo
    }), [menuInfo, menuExInfo, gridInfo, columnInfo, columnJson, typeInfo]);

    //탭 State & ref
    const [tabFormState, setTabFormState] = useState({
        tabSelectedRowData: null,
        tabDataList1: [],
        tabDataList2: [],
    });
    const { tabSelectedRowData, tabDataList1, tabDataList2 } = tabFormState;
    const TabItem = useMemo(() => [
        { key: 'Tab1', title: '어학', render: () => (<Tab1 selectData={tabSelectedRowData} conditionData={conditionData} formInfoProps={formInfoProps} dataSource={tabDataList1} />) },
        { key: 'Tab2', title: '상벌', render: () => (<Tab2 selectData={tabSelectedRowData} conditionData={conditionData} formInfoProps={formInfoProps} dataSource={tabDataList2} />) },
    ], [tabSelectedRowData, conditionData, formInfoProps, tabDataList1, tabDataList2]);
    const [currentTab, setCurrentTab] = useState('Tab1');
    const selectedIndex = TabItem.findIndex(item => item.key === currentTab);

    //Mount & 검색조건 변경시 자동 조회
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
                    DEPT_CD: conditionData.DEPT_CD,
                    RETIRE_YN: conditionData.RETIRE_YN,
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
        //다운로드
        BTN_DOWNLOAD: (action) => {
            if (menuInfo[0]?.PERM_DOWN_YN === 'N') return;

            fn_downloadExcel(grid1.current.instance(), menu_id);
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

    //탭 그리드 데이터 설정
    async function SetTabGrid(e: any) {
        const response = await postApi(api_path('SEL02'), {
            EMP_NO: e.EMP_NO
        }, menu_id, buttonAction.BTN_SEARCH.name);

        if (response.ErrorCode === 0) {
            setTabFormState(prev => ({
                ...prev,
                tabSelectedRowData: e,
                tabDataList1: response.outds1,
                tabDataList2: response.outds2,
            }));
        }
        else {
            showToast(response.ErrorMsg, 'error', 3000);
        }
    }

    //#region 그리드 이벤트
    const gridEventHandlers1 = {
        onCellClick: (e: any) => {
            if (e.rowType === 'data') {
                setSelectedRowData(e.row.data);

                SetTabGrid(e.row.data);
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
                    <SearchField label={glossary("DEPT_CD")}>
                        <SXTextBox
                            value={conditionData.DEPT_CD}
                            onValueChanged={(e) => handleChange('DEPT_CD', e.value)}
                        />
                    </SearchField>

                    <SearchField label={glossary("RETIRE_YN")}>
                        <SXCheckBox
                            value={conditionData.RETIRE_YN === 'Y'}
                            onValueChanged={(e) => handleChange('RETIRE_YN', e.value ? 'Y' : 'N')}
                        />
                    </SearchField>
                </div>
            </SearchArea>

            <Splitter
                className='body-container layout-double'
                orientation="horizontal"
            >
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

                <Item resizable={true} collapsible={true} size="800px" minSize="800px">
                    <SXTabPanel
                        dataSource={TabItem}
                        onSelectionChanged={(key) => setCurrentTab(key)}
                        selectedIndex={selectedIndex}
                    />
                </Item>
            </Splitter>
        </Loading>
    );
}
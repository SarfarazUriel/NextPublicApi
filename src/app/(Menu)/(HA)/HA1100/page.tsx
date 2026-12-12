//**********************************
// Page        : 인사정보 등록 
// Creator     : Kwon Ga ryeong
//**********************************

'use client';

//React & Next.js
import React, { useState, useEffect, useRef } from 'react';

//Components
import Detail from './Detail'
import { Loading, TitleArea, SearchArea, SearchField } from '@/app/Common';
import { SXDataGrid, SXPopup, SXSelectBox, SXTextBox, SXCheckBox } from '@/components';

//Utils 
import i18n from '@/utils/Helper/i18n';
import { postApi, fn_downloadExcel, showToast } from '@/utils';

//Hooks
import { useFormInfo, useDataInfo } from '@/hooks';

//Zustand store
import { useTabStore } from '@/store/tabStore';
import { useAuthStore } from '@/store/authStore';

export default function HA1100(props: { menu_id: string, params: any }) {

    //Form Code & Path  
    const { menu_id, params } = props;
    const api_path = (view: string) => `/api/${menu_id}_${view}`;

    //숨김버튼
    const hideButton = ['BTN_SAVE', 'BTN_DELETE'];

    //공통코드 
    const type_list = ['EMP_NO_CD', 'SEX', 'BIRTH_DAY_CD', 'IMPDMT_CD', 'FRGNR_CD', 'NATIONCD', 'LIVE_CD', 'ON_WORK_CD', 'EMPLOYMENT_CD', 'LAST_SCHOOL_CD', 'PART_CD', 'POSITION_CD', 'DUTY_CD', 'SERIES_CD', 'RESPONSI_CD', 'RETIRE_CAUSE_CD'];

    //검색조건
    const [conditionData, setConditionData, handleChange] = useDataInfo({
        CORCD: useAuthStore.getState()?.userInfo?.[0]?.CORCD ?? "",
        BIZCD: useAuthStore.getState()?.userInfo?.[0]?.BIZCD ?? "",
        EMP_NO_CD: "",
        DEPT_CD: "",
        RETIRE_YN: ""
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
                    BIZCD: conditionData.BIZCD,
                    EMP_NO_CD: conditionData.EMP_NO_CD,
                    DEPT_CD: conditionData.DEPT_CD,
                    RETIRE_YN: conditionData.RETIRE_YN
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
                            dataSource={typeInfo?.["BIZCD"]}
                        />
                    </SearchField>

                    <SearchField label={glossary("EMP_NO_CD")}>
                        <SXSelectBox
                            value={conditionData.EMP_NO_CD}
                            onValueChanged={(e) => handleChange('EMP_NO_CD', e.value)}
                            dataSource={typeInfo?.["EMP_NO_CD"]}
                        />
                    </SearchField>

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
                    width={1350}
                    height={640}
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
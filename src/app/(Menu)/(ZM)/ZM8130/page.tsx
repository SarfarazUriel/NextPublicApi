//**********************************
// Page        : 로그분석
// Creator     : LIM
//**********************************

'use client';

//React & Next.js
import React, { useState, useEffect, useRef } from 'react';

//DevExtreme
import Splitter, { Item } from 'devextreme-react/splitter';

//Devextreme
import { PolarChart, Series, CommonSeriesSettings, Label, Connector, Tooltip, Legend, ArgumentAxis, Strip } from 'devextreme-react/polar-chart';
import { Margin } from 'devextreme-react/cjs/bar-gauge';

//Components
import { Loading, TitleArea, SearchArea, SearchField } from '@/app/Common';
import { SXBarChart, SXButton, SXDataGrid, SXDateRangeBox, SXPieChart, SXPopup } from '@/components';
import { BarChartType, ColorPalette, LineChartType, PieChartType } from '@/components/Chart/ChartType';

//Utils 
import i18n from '@/utils/Helper/i18n';
import { postApi, fn_downloadExcel, showToast, fn_stringNow, fn_stringNowAddDay, postApiBufferResult } from '@/utils';

//Hooks
import { useFormInfo, useDataInfo } from '@/hooks';

//Zustand store
import { useTabStore } from '@/store/tabStore';

export default function ZM8130(props: { menu_id: string, params: any }) {

    //Form Code & Path  
    const { menu_id, params } = props;
    const api_path = (view: string) => `/api/${menu_id}_${view}`;

    //숨김버튼
    const hideButton = ['BTN_SAVE', 'BTN_NEW', 'BTN_DELETE'];

    //공통코드 
    const type_list = [];

    //검색조건
    const [conditionData, setConditionData, handleChange] = useDataInfo({
        SYSCD: '',
        STA_DATE: fn_stringNowAddDay(-7),
        END_DATE: fn_stringNow(),
    });

    //차트 DataList
    const [dataList1, setDataList1] = useState<any[]>([]);
    const [dataList2, setDataList2] = useState<any[]>([]);
    const [dataList3, setDataList3] = useState<any[]>([]);
    const [dataList4, setDataList4] = useState<any[]>([]);

    const [title, setTitle] = useState("");

    //차트 시리즈
    const [LoginSeries, setLoginSeries] = useState<any[]>([]);
    const usePageSeries = [{
        VAL_FIELD: 'NUM_VAL',
        ARG_FIELD: 'STR_VAL',
        NAME: " ",
    }];

    //Custom Hooks & Store     
    const { removeTab } = useTabStore();
    const { loading, menuInfo, menuExInfo, gridInfo, columnInfo, columnJson, typeInfo, glossary, message } = useFormInfo(menu_id, type_list);

    //Mount
    useEffect(() => {
        buttonAction.BTN_SEARCH(buttonAction.BTN_SEARCH.name);

        setTitle(glossary("USE_BY_TIME"))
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
                    setLoginSeries(response.outds1);
                    setDataList1(response.outds2);
                    setDataList2(response.outds3);
                    setDataList3(response.outds4);

                    setTitle(glossary("USE_BY_TIME"))
                    setDataList4([])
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
        },
        //다운로드
        BTN_DOWNLOAD: (action) => {
            if (menuInfo[0]?.PERM_DOWN_YN === 'N') return;
        },
        //닫기
        BTN_CLOSE: async (action) => {
            removeTab(menu_id);
        },

        BTN_SAVE: async (action) => { },
        BTN_DELETE: async (action) => { },
        BTN_PRINT: async (action) => { },
        BTN_UPLOAD: async (action) => { },
        BTN_PROCESS: async (action) => { },

        BTN_REPORT: async (action) => {
            try {
                try {
                    const response = await postApiBufferResult('/api/SampleReport.do', {
                        A_RPT_DIV: 'A',
                    });

                    const pdfBlob = new Blob([response], { type: 'application/pdf' });
                    const blobUrl = URL.createObjectURL(pdfBlob);

                    window.open(blobUrl);
                } catch (ex) {

                }
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
            }
        },
    }

    async function GetTimeData(params: string) {
        try {
            setTitle('[' + params + '] ' + glossary("USE_BY_TIME"))

            const responseChart = await postApi(api_path('SEL02'), {
                A_POINT_DATE: params
            }, menu_id, "BTN_SEARCH");

            if (responseChart.ErrorCode === 0) {
                setDataList4(responseChart.outds1);
            }
            else {
                showToast(message(responseChart.ErrorMsg), 'error', 3000);
            }
        }
        catch (ex) {
            showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
        }
    }

    return (
        <Loading loading={!loading}>
            {/* 제목 및 버튼 */}
            <TitleArea menu_id={menu_id} menuInfo={menuInfo} hideButton={hideButton} onAction={handleButtonClick} >
                <SXButton buttonText={glossary('Sample Report')} buttonKey='BTN_REPORT' onButtonAction={handleButtonClick} />
            </TitleArea>

            {/* 검색조건 */}
            <SearchArea>
                <div className="condition-group level-1 custom-width">
                    <SearchField label={glossary("LOG_DATE")} >
                        <SXDateRangeBox width={270}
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

            <Splitter
                className='body-container layout-double'
                orientation="horizontal"
            >
                <Item resizable={true} collapsible={true} minSize="550px">
                    <SXBarChart
                        id={"chart"}

                        title={glossary("LOGIN_CNT_BY_DATE")}
                        palette={ColorPalette.HarmonyLight}
                        dataSource={dataList1}
                        series={LoginSeries}
                        type={BarChartType.stackedbar}
                        showCrosshair={true}
                        showLabel={true}
                        showTooltip={true}
                        showLegend={true}
                        useExport={false}

                        height={"300px"}
                    />
                </Item>

                <Item resizable={true} collapsible={true} size="750px" minSize="650px">
                    <SXPieChart
                        id={"chart2"}
                        title={glossary("USE_PAGE_TOP_TEN")}
                        palette={ColorPalette.SoftPastel}
                        dataSource={dataList2}
                        series={usePageSeries}
                        type={PieChartType.doughnut}
                        showLabel={true}
                        showLegend={true}
                        showTooltip={false}
                        useExport={true}

                        height={"300px"}
                    />
                </Item>
            </Splitter>


            <div className='body-container layout-double' style={{ height: 'calc(100vh - 300px)' }}>
                {/* 입력란 & 그리드 */}
                <div className='condition' style={{ width: '900', display: "flex" }}>
                    <div style={{ width: "450", flexFlow: "left" }}>
                        <PolarChart
                            id="radarChart"
                            dataSource={dataList3}
                            title={glossary("USE_BY_DATE")}
                            width={450}

                            onPointClick={function (e) {
                                const pointData = e.target.data;

                                GetTimeData(pointData.arg)
                            }}
                        >
                            <CommonSeriesSettings
                                type={'bar'}

                            >
                            </CommonSeriesSettings>

                            <Legend visible={false} />
                            <Tooltip
                                enabled={true}
                            />
                            <Series
                                valueField="NUM_VAL"
                                name="DATE"
                                color="#ba4d51"
                            >
                                <Label visible={true}
                                    format="fixedPoint"
                                    position='outside'
                                    customizeText={(pointInfo) => `${pointInfo.valueText}`}


                                >
                                    <Connector visible={true}></Connector>
                                </Label>
                            </Series>
                            <Margin
                                top={50}
                                bottom={50}
                                left={100}
                            />
                        </PolarChart>

                    </div>
                    <div style={{ width: "450" }}>
                        <PolarChart
                            id="radarChart"
                            dataSource={dataList4}
                            title={title}
                            width={350}
                        >
                            <CommonSeriesSettings
                                type={'bar'}
                                label={{
                                    visible: true,
                                    position: 'outside',
                                    customizeText: (pointInfo) => `${pointInfo.valueText}`,
                                }}
                            />

                            <ArgumentAxis>
                                <Strip
                                    startValue="08"
                                    endValue="18"
                                    color="#f5edd1ff">
                                </Strip>
                                <Strip
                                    startValue="00"
                                    endValue="06"
                                    color="#545e80ff">
                                </Strip>
                                <Strip
                                    startValue="20"
                                    endValue="24"
                                    color="#545e80ff">
                                </Strip>
                            </ArgumentAxis>

                            <Legend visible={false} />
                            <Tooltip
                                enabled={true}
                            />
                            <Series
                                valueField="NUM_VAL"
                                name="DATE"
                                color="#749949ff"
                            />
                            <Margin
                                top={50}
                                bottom={50}
                                left={100}
                            />
                        </PolarChart>
                    </div>
                </div>

                <div className='condition' style={{ width: 'calc(100vh - 360px)' }}>

                </div>
            </div>
        </Loading>
    );
}

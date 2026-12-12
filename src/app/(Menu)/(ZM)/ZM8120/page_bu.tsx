//**********************************
// Page        : 공통코드 정보 
// Creator     : Choi Sung il 
//**********************************

'use client';

//React & Next.js
import React, { useState, useEffect, useRef } from 'react';

//Components
import { Loading } from '@/app/Common';

//Utils 
import { postApi, showToast } from '@/utils';

//Hooks
import { useMessageInfo, useMenuInfo, useGridInfo } from '@/hooks';

//Zustand store
import { useTabStore } from '@/store/tabStore';
import { SXBarChart, SXPieChart } from '@/components';
import { ITooltipProps, Link, Node, Tooltip } from 'devextreme-react/cjs/sankey';
import { postFormDataApi } from '@/utils/Helper/api';
import { postApiBufferResult } from '@/utils/Helper/api';

import { BarChartType, ColorPalette, LineChartType } from '@/components/Chart/ChartType';
import { PieChartType } from '@/components/Chart/ChartType';
import { PieChartTypes } from 'devextreme-react/cjs/pie-chart';
import SXLineChart from '@/components/Chart/LineChart/SXLineChart';
import SXCombinChart from '@/components/Chart/CombinChart/SXCombinChart';

import HtmlEditor, {
    Toolbar,
    MediaResizing,
    ImageUpload,
    Item,
} from 'devextreme-react/html-editor';
import { FileUploader } from 'devextreme-react';
import { FileUploaderTypes } from 'devextreme-react/cjs/file-uploader';
import SXFileUploader from '@/components/FileUploader/SXFileUploader';

import FileManager, { Permissions, FileManagerTypes, FileSelectionItem } from 'devextreme-react/file-manager';
import SXFileManager from '@/components/FileManager/SXFileManager';


export default function Zd050Index() {
    //Form Code & Path  
    const form_cd = 'ZD220';
    const form_path = '/(Menu)/(' + form_cd.substring(0, 2) + ')/' + form_cd;

    const disabledProductLabel = { 'aria-label': 'Disabled Product' };
    const [editorValue, setEditorValue] = useState('');

    //공통코드 
    const comm_cd = 'CORCD';

    //Ref
    const grid1 = useRef(null);
    const grid2 = useRef(null);

    //Custom Hooks & Store     
    //const { glossaryReady } = useGlossaryInfo(form_cd);
    const { messageReady, message } = useMessageInfo();
    const { menuReady } = useMenuInfo(form_cd);
    const { gridReady } = useGridInfo(form_cd);
    //const { commReady } = useCommInfo(comm_cd);
    const loading = !messageReady || !menuReady || !gridReady;// || !commReady;

    const { removeTab } = useTabStore();

    const data = [
        { source: 'Spain', target: 'United States of America', weight: 2 },
        { source: 'Germany', target: 'United States of America', weight: 8 },
        { source: 'France', target: 'United States of America', weight: 4 },
        { source: 'Germany', target: 'Great Britain', weight: 2 },
        { source: 'France', target: 'Great Britain', weight: 4 },
        { source: 'United States of America', target: 'Australia', weight: 6 },
        { source: 'United States of America', target: 'New Zealand', weight: 5 },
        { source: 'United States of America', target: 'Japan', weight: 3 },
        { source: 'Great Britain', target: 'New Zealand', weight: 4 },
        { source: 'Great Britain', target: 'Japan', weight: 1 },
    ];

    const chartSeries = [{
        VAL_FIELD: 'oranges',
        ARG_FIELD: 'day',
        NAME: 'My oranges',
        TYPE: 'bar',
        COLOR: "#ffaa66",
        AXIS: "A",
        //PANE : "TOP"
    }, {
        VAL_FIELD: "plum",
        ARG_FIELD: 'day',
        NAME: 'My Plum',
        TYPE: 'spline',
        COLOR: "#b33263ff",
        AXIS: "B",
        //PANE : "BOTTOM"
    }
    ];

    const paneList = [
        /*
        {
            pane : "TOP"
        }, {
            pane : "BOTTOM"
        }*/
    ];

    const axisList = [
        {
            NAME: "A",
            POSITION: "left",
            INTERVAL: "2",
            SHOWLINE: true,
        }, {
            NAME: "B",
            POSITION: "right",
            INTERVAL: "2",
            SHOWLINE: false,
        }
    ];

    const constantLineList = [
        {
            VALUE: "10",
            WIDTH: "2",
            COLOR: "#fc3535",
        }, {
            VALUE: "2",
            WIDTH: "2",
            COLOR: "#3542fc",
        }
    ];

    const customizeLinkTooltip: ITooltipProps['customizeLinkTooltip'] = (info) => ({
        html: `<b>From:</b> ${info.source}<br/><b>To:</b> ${info.target}<br/><b>Weight:</b> ${info.weight}`,
    });

    const [dataList1, setDataList1] = useState<any[]>([]);
    const [dataSource, setDataList2] = useState<any[]>([]);

    const [dataList2, setDataList3] = useState<any[]>([]);

    //Mount
    useEffect(() => {
        search();
    }, []);

    //조회 
    const search = async () => {
        try {

        }
        catch (ex) {

        }
    };

    const close = async () => {
        removeTab(form_path);
    };

    const [file, setFile] = useState([]);	//파일

    const handleChangeFile = (event) => {
        setFile(event.target.files);
    }

    const Send = async () => {
        const fd = new FormData();
        // 파일 데이터 저장

        if (file.length > 0) {
            Object.values(file).forEach((file) => fd.append("file", file));

            const response = await postFormDataApi('/api/EXCEL_READ_SAMPLE', {

            }, fd)

            if (response.ErrorCode === 0) {
                const searchList = response.outds1;
                setDataList1(searchList);


            } else {

            }
        }
        else {
            showToast(message('ERROR') + `: ${"엑셀 파일을 선택해주세요"}`, 'error', 3000);
        }
    }

    const Get = async () => {
        const SetdataSource = [{
            day: 'Monday',
            oranges: 3,
            plum: 4,
        }, {
            day: 'Tuesday',
            oranges: 2,
            plum: 7,
        }, {
            day: 'Wednesday',
            oranges: 3,
            plum: 3,
        }, {
            day: 'Thursday',
            oranges: 4,
            plum: 1,
        }, {
            day: 'Friday',
            oranges: 6,
            plum: 8,
        }, {
            day: 'Saturday',
            oranges: 11,
            plum: 7,
        }, {
            day: 'Sunday',
            oranges: 4,
            plum: 11,
        }];
        setDataList2(SetdataSource);

    }

    function pointClickHandler(arg: PieChartTypes.PointClickEvent) {
        arg.target.select();
    }

    const getReportA = async () => {
        {
            try {

                const response = await postApiBufferResult('/api/SampleReport.do', {
                    A_RPT_DIV: 'A',
                });


                const pdfBlob = new Blob([response], { type: 'application/pdf' });

                const blobUrl = URL.createObjectURL(pdfBlob);
                window.open(blobUrl); // 새 탭에               
            } catch (ex) {

            }
        }
    }

    const [isDownloading, setIsDownloading] = useState(false);

    const downloadImage = (info: any) => {
        setIsDownloading(true);
        const fileUrl = `${info.FILE_PATH}`;

        fetch(fileUrl)
            .then((response) => response.blob())
            .then((blob) => {
                const url = window.URL.createObjectURL(new Blob([blob]));
                const a = document.createElement("a");
                a.href = url;
                //a.setAttribute("download", "My_Picture.jpg");
                a.download = info.FILE_NM;
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);
                setIsDownloading(false);
            })
            .catch((error) => {
                console.error("파일 다운로드 오류:", error);
                setIsDownloading(false);
            });
    };

    const GetImageList = async () => {

        const response = await postApi('/api/ZD220_SEL04.do', {

        })

        if (response.ErrorCode === 0) {
            const searchList = response.outds1;

            setDataList3(searchList);
        }
        else {

        }

    }


    // file u
    const [selectedFiles, setSelectedFiles] = useState('');
    const [FileList, setFileList] = useState<any[]>([]);

    const formid = "ZM9110";
    //const getFileInfo = async () =>
    function OnFileUploaded(e) {
        const responseText = e.request.response;
        const data = JSON.parse(responseText);


        if (selectedFiles.length == 0) {
            setSelectedFiles(data.url)
        }
        else {
            setSelectedFiles(prev => prev + "," + data.url)
        }

        // GetFileInfo(selectedFiles);
    }


    //Mount
    useEffect(() => {
        GetFileInfo(selectedFiles);
    }, [selectedFiles]);

    async function GetFileInfo(fileList?: String) {
        try {

            const response = await postApi('/api/GET_FILE_INFO_LIST', {
                A_CORCD: '1000',
                A_FILEID: fileList,
            });


            if (response.ErrorCode === 0) {
                const searchList = response.outds1;
                setFileList(searchList);


            } else {
                setFileList([])
            }
        } catch (ex) {

        }
    }

    const [inputValue, setFileValue] = useState('');

    return (
        <Loading loading={loading}>
            <div className='content_top'>

                <div style={{ width: "100%" }}>
                    <div>
                        <div>
                            Excel Read :  <input type="file" id="file11" accept=".xlsx, .xlsm, .xls"
                                onChange={handleChangeFile} multiple={true}></input>
                        </div>

                    </div>
                </div>
                <button style={{ width: "80px", marginRight: "10px" }} onClick={() => Send()}>Send Excel</button>

                <button style={{ width: "80px", marginRight: "10px" }} onClick={() => Get()}>Get Chart</button>

                <button style={{ width: "80px", marginRight: "10px" }} onClick={() => getReportA()}>Get Report</button>

                <div>
                    {dataList1
                        .map((col: any, index) => {
                            return (
                                <div key={index}>{col.NAME} | {col.EMAIL} | {col.ID} | {col.MOBILE} | {col.TYPE}</div>
                            )
                        }
                        )
                    }


                </div>
            </div>
            <div style={{ width: "100%", visibility: 'visible' }}>
                <div style={{ float: "left", width: "50%" }}>
                    <SXBarChart
                        id={"chart"}
                        title={"My Bar Chart Test"}
                        palette={ColorPalette.DarkMoon}
                        dataSource={dataSource}
                        series={chartSeries}
                        type={BarChartType.bar}
                        showCrosshair={false}
                        showLabel={true}
                        showLegend={true}
                        showTooltip={false}
                        useExport={true}
                        height={"200px"}
                    />
                </div>

                <div style={{ float: "left", width: "50%" }}>
                    <SXPieChart
                        id={"chart2"}
                        height={"200px"}
                        title={"My Chart Test"}
                        palette={ColorPalette.SoftPastel}
                        dataSource={dataSource}
                        series={chartSeries}
                        type={PieChartType.doughnut}
                        showLabel={false}
                        showLegend={true}
                        showTooltip={true}
                        useExport={true}

                        onPointClick={pointClickHandler}


                    />
                </div>
            </div>

            <div style={{ width: "100%", visibility: 'visible' }}>
                <div style={{ float: "left", width: "50%" }}>
                    <SXLineChart
                        id={"chart"}
                        height={"200px"}
                        title={"My Line Chart"}
                        palette={ColorPalette.Violet}
                        dataSource={dataSource}
                        series={chartSeries}
                        type={LineChartType.spline}
                        pane={paneList}
                        showCrosshair={true}
                        showLabel={true}
                        showTooltip={true}
                        showLegend={true}
                        useExport={false}
                    />
                </div>

                <div style={{ float: "left", width: "50%" }}>
                    <SXCombinChart
                        id={"chart2"}
                        title={"My Chart Test"}
                        palette={ColorPalette.Vintage}
                        dataSource={dataSource}
                        axisList={axisList}
                        series={chartSeries}
                        constantLineList={constantLineList}
                        showCrosshair={false}
                        showLabel={true}
                        showLegend={true}
                        showTooltip={true}
                        useExport={true}

                        height={"200px"}
                    >

                    </SXCombinChart>
                </div>
            </div>

            <div style={{ width: "100%" }}>

                <HtmlEditor height="300px"
                    value={editorValue}
                    onValueChange={e => setEditorValue(e)}
                >
                    <MediaResizing enabled={true} />
                    <ImageUpload

                        fileUploaderOptions={
                            {
                                onUploaded(e) {
                                    const responseText = e.request.response;
                                    const data = JSON.parse(responseText);
                                    const imageUrl = "<img src='http://localhost:8086/image/Editor/" + data.url + "'>";
                                    //const index = editorRef.current.instance.getSelection().index;
                                    //editorRef.current.instance.insertEmbed(0, 'image', { src: "http://localhost:8086/image/Editor/" + newImageUrl });

                                    setEditorValue(prev => prev + imageUrl)

                                },
                                // maxFileSize:4000000,
                                accept: "image/*"
                            }
                        }

                        fileUploadMode="server" uploadUrl="/api/FILE_UPLOAD_EDITOR.do" tabs={['file', 'url']} uploadDirectory="http://localhost:8086/image/Editor/" />
                    <Toolbar multiline={true}>
                        <Item name="redo" />
                        <Item name="separator" />
                        <Item name="separator" />
                        <Item name="bold" />
                        <Item name="italic" />
                        <Item name="strike" />
                        <Item name="underline" />
                        <Item name="separator" />
                        <Item name="alignLeft" />
                        <Item name="alignCenter" />
                        <Item name="alignRight" />
                        <Item name="alignJustify" />
                        <Item name="separator" />
                        <Item name="orderedList" />
                        <Item name="bulletList" />
                        <Item name="separator" />
                        <Item name="separator" />
                        <Item name="color" />
                        <Item name="background" />
                        <Item name="separator" />
                        <Item name="link" />
                        <Item name="image" />
                        <Item name="separator" />
                        <Item name="clear" />
                        <Item name="codeBlock" />
                        <Item name="blockquote" />
                        <Item name="separator" />
                        <Item name="insertTable" />
                        <Item name="deleteTable" />
                        <Item name="insertRowAbove" />
                        <Item name="insertRowBelow" />
                        <Item name="deleteRow" />
                        <Item name="insertColumnLeft" />
                        <Item name="insertColumnRight" />
                        <Item name="deleteColumn" />
                    </Toolbar>
                </HtmlEditor>
            </div>

            <div style={{ width: "100%", visibility: 'visible' }}>
                <SXFileUploader
                    name='fu1'
                    isMultiple={true}
                    fileAccept={'*'}
                    className=""
                    formID="ZM9110"
                    read={false}
                    value="e5a8a145-b1f6-4a72-b882-49af09bc05d4,e3f42065-7fd2-4de9-8684-cd0e4c705994,3afd7b6c-a689-43d9-ab10-cb64297abde3"
                    onChange={setFileValue}
                />
            </div>
            {inputValue}

            <div>
                <SXFileManager
                    name='fm1'
                    isCreate={true}
                    isMove={true}
                    isDelete={true}
                    isRename={true}
                    isUpload={true}
                    isDownload={true}
                >
                </SXFileManager>

            </div>
        </Loading>
    );
}

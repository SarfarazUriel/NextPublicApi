//**********************************
// Page        : 메인화면 - 게시판 최근글
// Creator     : LIM
//**********************************

//React & Next.js
import { useCallback, useEffect, useRef, useState } from "react";

//Devextreme
import { Tabs } from "devextreme-react";

//Components
import { SXPopup } from '@/components';
import NoticeDetail from "./NoticeDetail";

//Utils 
import { postApi, showToast, fn_stringNowAddDay } from '@/utils';

//Hooks
import { useFormInfo } from '@/hooks';

export default function HOME_COMMUNITY() {

    //공통코드 
    const type_list = ['CORCD', 'BIZCD', 'LINE_DIV', 'LANG_CD'];

    //Custom Hooks & Store     
    const { loading, menuInfo, menuExInfo, gridInfo, columnInfo, columnJson, typeInfo, glossary, message } = useFormInfo("ZM7110", type_list);

    const tabsText = [
        { id: 0, text: glossary("ALL") },
        { id: 1, text: glossary("ANNOUNCEMENT") },
        { id: 2, text: glossary("BOARD") },
    ];


    const [selectedIndex, setSelectedIndex] = useState(0);

    //그리드 State & ref
    const [dataList1, setDataList1] = useState<any[]>([]);
    const [selectedRowData, setSelectedRowData] = useState<Record<string, any>>(null);

    //팝업 State
    const [showDetail1, setShowDetail1] = useState(false);

    //Mount
    useEffect(() => {
        SetBoard(0);
    }, []);

    const handleButtonClick = async (args) => {
        try {
            SetBoard(args.itemData.id)
        }
        catch (ex) {
            showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
        }
    };

    const onSelectionChanged = useCallback(async (args) => {
        if (args.addedItems.length == 0) {

        }
        else {
            setSelectedIndex(Number(args.addedItems[0].id));
        }
    }, [setSelectedIndex]);

    //조회 
    const SetBoard = async (args) => {
        try {
            const response = await postApi("/api/ZMSERVICE_HOME_COMU01", {
                A_STA_DATE: fn_stringNowAddDay(-7),
                A_END_DATE: fn_stringNowAddDay(7),
                A_DIV: args,
            }, "HOME", "SELECT");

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
    };

    //팝업 열기 
    const OpenDetail = (rowData: any) => {
        setSelectedRowData(rowData);
        setShowDetail1(true);
    }

    return (
        <div className="section contents5" style={{ height: "100%" }}>
            <div className="main_tit">
                <span>{glossary("HOME_COMU")}</span>
            </div>

            <Tabs
                width={"auto"}
                dataSource={tabsText}

                stylingMode={"primary"}
                selectedIndex={selectedIndex}
                onSelectionChanged={onSelectionChanged}
                onItemClick={handleButtonClick}
            />

            <div className="board">
                {dataList1.map((col: any, index) => {
                    return (
                        <div
                            className="board_list"
                            key={col.POSTID}
                            style={{ fontWeight: col.FONT_BOLD }}
                            onDoubleClick={() => OpenDetail(col)}
                        >
                            <div className="excerpt">
                                [ {col.POST_DIV_NM} ] <>&nbsp;</> {col.TITLE}
                            </div>

                            <div className="meta">
                                {col.CRT_DATE}  <>&nbsp;</>  {col.EMPNM} <>&nbsp;</> {col.DEPTNM}
                            </div>
                        </div>
                    )
                })}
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
                    <NoticeDetail
                        selectData={selectedRowData}
                        menuInfo={menuInfo}
                        typeInfo={typeInfo}
                        onClose={() => setShowDetail1(false)}
                        onAction={handleButtonClick}
                    />
                </SXPopup>
            )}
        </div>
    );
};
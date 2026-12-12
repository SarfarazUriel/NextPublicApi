//**********************************
// Page        : Custom DataGrid
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React, { useCallback, useState, useMemo, useRef, useEffect } from 'react';

//DevExtreme
import DataGrid, { Column, Sorting, Scrolling, Paging, Pager, SearchPanel, GroupPanel, Grouping, FilterRow, Selection, LoadPanel, Summary, TotalItem, Editing, KeyboardNavigation } from 'devextreme-react/data-grid';
import { CheckBox } from 'devextreme-react/check-box';

//Types
import { SXDataGridProps } from '@/components/DataGrid/SXDataGrid.d';

const SXDataGrid = (props: SXDataGridProps) => {
    const { menu_id, grid_id, gridInfo, columnInfo, columnJson, menuInfo, dataSource, typeInfo, fixedHeight, fixedBottomHeight, ...rest } = props;
    const containerRef = useRef(null);

    // 그리드 & 메뉴정보
    // 기존의 컬럼정보 columnJsonMeta 는 코드 실행 우선순위 문제로 createColumnJsonMeta 아래로 이동
    const gridMeta = useMemo(() => gridInfo.find((col: any) => col.GRIDID == grid_id), [gridInfo, grid_id]);
    const columnMeta = useMemo(() => columnInfo.filter((col: any) => col.GRIDID == grid_id), [columnInfo, grid_id]);
    const menuMeta = useMemo(() => menuInfo?.[0], [menuInfo]);

    //메타데이터와 테이블간 대소문자 구분 해결 
    const standardizeKeysToUpperCase = (data) => {
        return data.map((item, index) => {
            const standardizedItem = {};
            for (const key in item) {
                // 모든 키를 대문자로 변환하여 새로운 객체에 할당
                standardizedItem[key.toUpperCase()] = item[key];
            }

            standardizedItem["dataIndex"] = index + 1

            return standardizedItem;
        });
    };

    const dataSourceWithIndex = standardizeKeysToUpperCase(dataSource);

    // 컬럼 Meta 정보 생성 ( columnInfo 기반으로 JSON Meta 정보 생성 ) - 기존의 columnJsonMeta 대체 로직
    const createColumnJsonMeta = (columnInfo, gridMeta) => {
        const columns = columnInfo.filter((col: any) => col.GRIDID == grid_id);
        const headLine = gridMeta.HEAD_LINE_CNT;

        // 1. 기본 3단계 컬럼 구조 생성
        const processed: any[] = [];

        for (let col of columns) {
            const lvl1CD = col["COLUMN_1LV_GLSRCD"];
            const lvl2CD = col["COLUMN_2LV_GLSRCD"];
            const lvl3CD = col["COLUMN_3LV_GLSRCD"];
            const lvl1NM = col["COLUMN_1LV_GLSRNM"];
            const lvl2NM = col["COLUMN_2LV_GLSRNM"];
            const lvl3NM = col["COLUMN_3LV_GLSRNM"];

            const columnOrder = col["COLUMN_ORDER"]

            let lvl1path = lvl3CD + ">" + lvl2CD + ">" + lvl1CD;
            let lvl1 = processed.find(l => l.COLUMN_GLSRCD_PATH == lvl1path)
            if (!lvl1) {
                lvl1 = { COLUMN_GLSRCD: lvl1CD, COLUMN_GLSRNM: lvl1NM, COLUMN_ORDER: columnOrder, COLUMN_GLSRCD_PATH: lvl1path, ...col };

                if (headLine >= 2) {
                    let lvl2path = lvl3CD + ">" + lvl2CD
                    let lvl2 = processed.find(l => l.COLUMN_GLSRCD_PATH == lvl2path)
                    if (!lvl2) {
                        lvl2 = { COLUMN_GLSRCD: lvl2CD, COLUMN_GLSRNM: lvl2NM, COLUMN_ORDER: columnOrder, COLUMN_GLSRCD_PATH: lvl2path, COLUMNS: [] };

                        if (headLine >= 3) {
                            let lvl3path = lvl3CD;
                            let lvl3 = processed.find(l => l.COLUMN_GLSRCD_PATH == lvl3path)
                            if (!lvl3) {
                                lvl3 = { COLUMN_GLSRCD: lvl3CD, COLUMN_GLSRNM: lvl3NM, COLUMN_ORDER: columnOrder, COLUMN_GLSRCD_PATH: lvl3path, COLUMNS: [] };
                                processed.push(lvl3);   // 3단그리드의 1단은 바로 추가 
                            }
                            lvl3.COLUMNS.push(lvl2);    // 2단이 같으면 2단의 하위노드로 추가 
                        }
                        else {
                            processed.push(lvl2);       // 2단그리드의 1단은 바로 추가
                        }
                    }
                    lvl2.COLUMNS.push(lvl1);            // 1단의 같으면 1단의 하위노드로 추가
                }
                else {
                    processed.push(lvl1);               // 1단그리드의 1단은 바로 추가
                }
            }
        }

        function removeDuplicateParentWithPrevCheck(nodes) {
            let result = [];

            for (let i = 0; i < nodes.length; i++) {
                let node = nodes[i];

                //console.log(node.COLUMN_ORDER)

                if (node.COLUMNS && node.COLUMNS.length > 0) {
                    // 재귀적으로 자식 처리
                    node.COLUMNS = removeDuplicateParentWithPrevCheck(node.COLUMNS);

                    // 첫 번째 자식 기준으로 상위 COLUMN_GLSRCD가 같으면 상위 제거
                    if (node.COLUMNS.length == 1 && node.COLUMNS[0].COLUMN_GLSRCD == node.COLUMN_GLSRCD) {
                        result.push(node.COLUMNS[0]);
                        continue; // 부모 노드 추가 안 함
                    }
                }

                // 중복 조건 아니면 그대로 추가
                result.push(node);
            }

            return result;
        }

        // 2. 부모자식간 노드 중복 제거
        function removeDuplicateParent(nodes) {
            let result = [];

            for (let node of nodes) {
                if (node.COLUMNS && node.COLUMNS.length > 0) {
                    // 재귀적으로 자식 처리
                    node.COLUMNS = removeDuplicateParent(node.COLUMNS);

                    // 첫 번째 자식 기준으로 상위 COLUMN_GLSRCD가 같으면 상위 제거
                    if (node.COLUMNS.length == 1 && node.COLUMNS[0].COLUMN_GLSRCD == node.COLUMN_GLSRCD) {
                        result.push(node.COLUMNS[0]);

                        continue; // 상위 노드 추가 안 함
                    }
                }

                // 중복이 없으면 그대로 추가
                result.push(node);
            }

            return result;
        }

        // 3. 동일한 레벨이 부모가 동일한 인접노드에 한하여 부모 병합
        function mergeAdjacentSameParents(nodes) {
            if (!nodes || nodes.length == 0) return [];

            const result = [];
            let prevNode = null;

            for (let node of nodes) {
                // 이전 노드가 존재하고 COLUMN_GLSRCD가 같으면 병합
                if (prevNode && prevNode.COLUMN_GLSRCD == node.COLUMN_GLSRCD) {
                    // 자식이 있으면 병합
                    prevNode.COLUMNS = prevNode.COLUMNS || [];

                    if (node.COLUMNS)
                        prevNode.COLUMNS.push(...node.COLUMNS);

                    // 자식도 재귀 처리
                    if (prevNode.COLUMNS && prevNode.COLUMNS.length > 0)
                        prevNode.COLUMNS = mergeAdjacentSameParents(prevNode.COLUMNS);

                } else {
                    // 새로운 노드
                    const newNode = { ...node };
                    // 자식 재귀 처리
                    if (newNode.COLUMNS && newNode.COLUMNS.length > 0)
                        newNode.COLUMNS = mergeAdjacentSameParents(newNode.COLUMNS);

                    result.push(newNode);
                    prevNode = newNode;
                }
            }

            return result;
        }

        // 4. 중복된 부모자식간 노드 제거 및  동일 레벨상의 컬럼 노드 병합
        let resultArray: any[] = (
            headLine >= 2
                ? mergeAdjacentSameParents(removeDuplicateParentWithPrevCheck(processed))
                : processed
        );

        // 5. 기존 JSON META 와 동일한 형태으로 반환
        return {
            SYSCD: gridMeta.SYSCD,
            MENUID: gridMeta.MENUID,
            GRIDID: gridMeta.GRIDID,
            COLUMNS: JSON.stringify(resultArray)
        };
    }

    // 컬럼정보
    const columnJsonMeta = useMemo(() => { return createColumnJsonMeta(columnInfo, gridMeta) }, [columnInfo, gridMeta]);

    //State & Ref
    const [selectedKeys, setSelectedKeys] = useState([]);
    const [gridHeight, setGridHeight] = useState(null);
    const [loadPanelEnabled, setLoadPanelEnabled] = useState(true);
    const checkLookup = useMemo(() => [
        { text: 'Y', value: 'Y' },
        { text: 'N', value: 'N' },
    ], []);

    // flag to ensure 'No.' column renders only once during column tree build
    const isOnceRef = useRef(true);

    //#region 그리드 높이
    const updateGridHeight = () => {
        if (fixedHeight != null) {
            setGridHeight(fixedHeight);
        } else if (containerRef.current) {
            const offsetTop = containerRef.current.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            const bottomPadding = 20;
            const fixedBottomHeightValue = typeof fixedBottomHeight === 'string' ? parseInt(fixedBottomHeight) : (fixedBottomHeight || 0);

            setGridHeight(windowHeight - offsetTop - bottomPadding - fixedBottomHeightValue);
        }
    };

    useEffect(() => {
        updateGridHeight();
        window.addEventListener('resize', updateGridHeight);
        return () => {
            window.removeEventListener('resize', updateGridHeight);
        };
    }, [fixedHeight]);
    //#endregion

    //#region 줄 번호 render 
    const fixCount = columnMeta.filter((col: any) => col.FROZEN_YN == 'Y').length;
    const renderLineNo = useCallback((cellInfo: any) => {
        const dataGrid = cellInfo.component;
        const rowIndex = cellInfo.rowIndex;

        const pageIndex = dataGrid.pageIndex();
        const pageSize = dataGrid.pageSize();

        const lineNo = (pageIndex * pageSize) + rowIndex + 1;

        return (
            <span>{lineNo}</span>
        );
    }, []);
    //#endregion

    //#region 데이터타입별 설정 
    function NumberFormat(formatType, decimalPlaces) {
        let num = "";
        let nummask = "";

        if (formatType == "0") {
            num = "#,###,###,###,###,###,##0";
        } else {
            num = "#,###,###,###,###,###,###";
        }

        if (decimalPlaces > 0) {
            nummask += ".";
            if (formatType == "0") {
                nummask += "0".repeat(decimalPlaces);
            }
            else {
                nummask += "#".repeat(decimalPlaces);
            }
        }

        return num + nummask;
    }

    const CheckCellTemplate = (cellInfo, col) => (
        <CheckBox
            value={cellInfo.value == "Y" || cellInfo.value == true}
            onValueChanged={(e) => {
                const prevValue = cellInfo.value == "Y" || cellInfo.value == true;
                e.component.option("value", prevValue);
            }}
        />
    );

    const CheckEditCellTemplate = (props) => (
        <CheckBox
            defaultValue={props.data.value == "Y" || props.data.value == true}
            onValueChanged={(e) => {
                props.data.setValue(e.value ? "Y" : "N");
            }}
        />
    );

    const ImageCellTemplate = (cellInfo) => (
        <img src={cellInfo.value} alt="" style={{ maxHeight: '50px' }} />
    );

    const ButtonCellTemplate = (cellInfo) => (
        <div className="gridInnerButton">{cellInfo.value}</div>
    );
    //#endregion

    //#region 컬럼 render
    const renderColumn = (column: any, isOnce: boolean) => {
        const parsedColumn = typeof column === 'string' ? JSON.parse(column) : column;

        {/* 줄번호 컬럼 */ }
        return (
            <>
                {isOnce && (
                    <Column
                        key={"dataIndex"}
                        dataField={"dataIndex"}
                        caption="No."

                        width={60}
                        alignment="center"
                        fixed={fixCount > 0}
                        {...(gridMeta?.PAGING_YN === 'Y' && fixCount > 0 ? { fixedPosition: 'left' } : {})}
                        allowSorting={false}
                        allowFiltering={false}
                    />
                )}

                {
                    parsedColumn.map((col: any, index) => {
                        if (col.COLUMNS && col?.COLUMNS.length > 0) {
                            return (
                                <Column
                                    key={col.COLUMN_GLSRCD}
                                    caption={col.COLUMN_GLSRNM}
                                    alignment={"center"}
                                >
                                    {renderColumn(col.COLUMNS, false)}
                                </Column>
                            );
                        }
                        else {
                            return (
                                <Column
                                    key={col.COLUMNID}
                                    dataField={col.COLUMNID}
                                    caption={col.COLUMN_GLSRNM}
                                    width={col.SIZE_UNIT == "P" ? `${col.COLUMN_WIDTH}%` : col.COLUMN_WIDTH}

                                    //컬럼조회여부
                                    visible={col?.DISPLAY_YN == 'Y' ? true : false}

                                    //컬럼정렬
                                    alignment={
                                        col?.HALIGN == 'C' ? "center" :
                                            col?.HALIGN == 'R' ? "right" :
                                                col?.HALIGN == 'L' ? "left"
                                                    : "center"
                                    }

                                    //컬럼고정
                                    fixed={col?.FROZEN_YN == 'Y' ? true : false}
                                    fixedPosition={col?.FROZEN_YN == 'Y' ? "left" : undefined}

                                    //수정가능여부 
                                    allowEditing={col?.EDITABLE_YN == 'Y' ? true : false}
                                    showEditorAlways={col?.EDITABLE_YN == 'Y' && col?.DATA_TYPE == 'CHECK' ? true : false}

                                    //그룹핑
                                    {...(col?.GROUPING_YN == 'Y' && {
                                        groupIndex: col?.GROUPING_IDX ?? 0
                                    })}

                                    //컬럼데이터타입 
                                    dataType={
                                        col?.DATA_TYPE == 'NUMBER' ? "number" :
                                            col?.DATA_TYPE == 'DATE' ? "date" :
                                                col?.DATA_TYPE == 'DATETIME' ? "datetime" :
                                                    col?.DATA_TYPE == 'CHECK' ? "boolean" :
                                                        col?.DATA_TYPE == 'IMAGE' ? "object" :
                                                            col?.DATA_TYPE == 'BUTTON' ? "object" :
                                                                "string"
                                    }
                                    allowFiltering={col?.DATA_TYPE == 'IMAGE' || col?.DATA_TYPE == 'BUTTON' ? false : true}

                                    //공통코드 
                                    {...(col?.TYPE_CLASSID && {
                                        lookup: {
                                            dataSource: typeInfo[col.TYPE_CLASSID],
                                            valueExpr: 'TYPECD',
                                            displayExpr: 'TYPENM',
                                            allowClearing: true,
                                        },
                                    })}

                                    //Number타입 
                                    {...(col?.DATA_TYPE == 'NUMBER' && {
                                        format: NumberFormat(col?.DATA_FORMAT, col?.DECIMAL_PLACES)
                                    })}

                                    //Date타입
                                    {...(col?.DATA_TYPE == 'DATE' && {
                                        format: col?.DATA_FORMAT === "YYYY-MM" ? "yyyy-MM" : "yyyy-MM-dd"
                                    })}

                                    //DateTime타입
                                    {...(col?.DATA_TYPE === 'DATETIME' && {
                                        format:
                                            col?.DATA_FORMAT === "YYYY-MM-DD" ? "yyyy-MM-dd" :
                                                col?.DATA_FORMAT === "YYYY-MM" ? "yyyy-MM" :
                                                    col?.DATA_FORMAT === "HH:MM" ? "HH:mm" :
                                                        col?.DATA_FORMAT === "HH:MM:SS" ? "HH:mm:ss" :
                                                            col?.DATA_FORMAT === "YYYY-MM-DD HH:MM" ? "yyyy-MM-dd HH:mm" :
                                                                col?.DATA_FORMAT === "YYYY-MM-DD HH:MM:SS" ? "yyyy-MM-dd HH:mm:ss" :
                                                                    "yyyy-MM-dd HH:mm:ss"
                                    })}

                                    //Check타입  
                                    {...(col?.DATA_TYPE == 'CHECK' && {
                                        cellRender: (cellInfo) => CheckCellTemplate(cellInfo, col),
                                        editCellComponent: CheckEditCellTemplate,
                                        lookup: {
                                            dataSource: checkLookup,
                                            displayExpr: 'text',
                                            valueExpr: 'value',
                                        },
                                        calculateFilterExpression: (filterValue, selectedFilterOperation, target) => {
                                            if (filterValue == 'Y') {
                                                return [col.COLUMNID, '=', 'Y'];
                                            }
                                            else if (filterValue == 'N') {
                                                return [col.COLUMNID, '=', 'N'];
                                            }
                                            else {
                                                return null;
                                            }
                                        }
                                    })}

                                    //Image타입  
                                    {...(col?.DATA_TYPE == 'IMAGE' && {
                                        cellRender: ImageCellTemplate,
                                    })}

                                    //Button타입  
                                    {...(col?.DATA_TYPE == 'BUTTON' && {
                                        cellRender: ButtonCellTemplate,
                                    })}
                                />
                            )
                        }
                    })
                }
            </>
        );
    }
    //#endregion

    const columns = useMemo(() => {
        //재귀 함수로 생성된 컬럼 엘리먼트들
        const renderedColumns = renderColumn(columnJsonMeta.COLUMNS, true);

        //삭제 버튼 컬럼
        const deleteColumn = gridMeta?.USE_ROWDEL_YN === 'Y' ? (
            <Column
                key="delete-button"
                type="buttons"
                width={60}
                buttons={['delete']}
            />
        ) : null;

        const columnArray = React.Children.toArray(renderedColumns.props.children);

        return [
            ...columnArray,
            ...(deleteColumn ? [deleteColumn] : [])
        ];
    }, [columnJsonMeta.COLUMNS, gridMeta?.USE_ROWDEL_YN]);

    return (
        <div ref={containerRef} style={{ height: '100%' }}>
            <DataGrid
                dataSource={dataSourceWithIndex}

                //높이, 너비
                height={gridHeight}
                width={'100%'}

                showBorders={true}
                showColumnLines={true}
                repaintChangesOnly={false}

                //선택모드 
                selectedRowKeys={selectedKeys}
                onSelectionChanged={(e) => {
                    setSelectedKeys(e.selectedRowKeys);
                }}

                //컬럼 위치이동 % 사이즈조정
                allowColumnReordering={true}
                allowColumnResizing={true}
                columnResizingMode={'widget'}
                columnAutoWidth={false}

                //그리드 준비여부 
                onContentReady={() => {
                    setLoadPanelEnabled(false);
                }}

                //체크박스 강제 초기값 설정
                onInitNewRow={(e) => {
                    if (gridMeta?.BATCH_EDIT_YN == 'Y') {
                        columnMeta.forEach(col => {
                            if (col.DATA_TYPE === 'CHECK') {
                                e.data[col.COLUMNID] = 'N';
                            }
                        });
                    }
                }}

                {...rest}
            >
                {/* 선택모드 */}
                <Selection
                    mode={gridMeta?.SELECTION_MODE == 'M' ? "multiple" : "single"}
                    selectAllMode={"allPages"}
                    showCheckBoxesMode={"always"}
                    deferred={gridMeta?.SELECTION_MODE == 'M' && true}
                />

                {/* 정렬 */}
                <Sorting mode="multiple" />

                {/* 가상스크롤 */}
                {gridMeta?.PAGING_YN != 'Y' && (
                    <Scrolling
                        mode="virtual"
                        rowRenderingMode="virtual"
                        columnRenderingMode="virtual"
                    />
                )}

                {/* 페이징 */}
                {gridMeta?.PAGING_YN == 'Y' && (
                    <>
                        <Paging defaultPageSize={100} />
                        <Pager
                            visible={true}
                            allowedPageSizes={[100, 200, 1000, 'all']}
                            displayMode={"full"}
                            showPageSizeSelector={true}
                            showInfo={true}
                            showNavigationButtons={true} />
                    </>
                )}

                {/* 필터링 */}
                <FilterRow visible={gridMeta?.FILTER_YN == 'Y' ? true : false} />
                {/* <FilterPanel visible={gridMeta?.FILTER_YN == 'Y' ? true : false} /> */}
                <SearchPanel visible={gridMeta?.GLOBAL_FILTER_YN == 'Y' ? true : false} />
                <GroupPanel visible={gridMeta?.GROUP_YN == 'Y' ? true : false} />
                <Grouping autoExpandAll={true} />

                {/* 로딩 */}
                <LoadPanel enabled={loadPanelEnabled} />

                {/* 수정 */}
                <Editing
                    mode={(gridMeta?.BATCH_EDIT_YN == 'Y') ? "batch" : "cell"}
                    allowAdding={gridMeta?.BATCH_EDIT_YN == 'Y' && gridMeta?.USE_ROWADD_YN == 'Y' && menuMeta.PERM_NEW_YN == 'Y' ? true : false}
                    allowUpdating={gridMeta?.BATCH_EDIT_YN == 'Y' && gridMeta?.USE_ROWUPD_YN == 'Y' && menuMeta.PERM_SAVE_YN == 'Y' ? true : false}
                    allowDeleting={gridMeta?.USE_ROWDEL_YN == 'Y' && menuMeta.PERM_DEL_YN == 'Y' ? true : false}
                    selectTextOnEditStart={false}
                    startEditAction={'click'}
                    useIcons={true}
                />
                <KeyboardNavigation
                    enterKeyAction="moveFocus"
                    editOnKeyPress={true}
                    enterKeyDirection="row"
                />

                {/* 컬럼 */}
                columns= {columns}

                {/* 합산 Summary */}
                {columnMeta.some((col: any) => col.SUMMARY_YN == 'Y') ? (
                    <Summary recalculateWhileEditing={true}>
                        {columnMeta.map((col: any) =>
                            col.SUMMARY_YN == 'Y' && col.DATA_TYPE == 'NUMBER' ? (
                                <TotalItem
                                    key={col.COLUMNID}
                                    column={col.COLUMNID}
                                    summaryType="sum"
                                    displayFormat={"{0}"}
                                    valueFormat={NumberFormat(col?.DATA_FORMAT, col?.DECIMAL_PLACES || 0)}
                                />
                            ) : null
                        )}
                    </Summary>
                ) : null}

            </DataGrid>
        </div>
    );
};

export default SXDataGrid;
//**********************************
// Page        : 엑셀업로드 팝업
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXButton, SXDataGrid, SXFileUploader } from '@/components';
import { Loading } from '@/app/Common';

//Utils 
import { postFormDataApi, postApi, fn_downloadExcel, showToast } from '@/utils';

//Types
import { PopupExcelProps } from '@/types';
import { useGridInfo } from '@/hooks';

export default function PopupExcel(props: PopupExcelProps) {
    const { menuInfo, grid_id, gridHeight, hideButton, keyValue, excelCheckUrl, excelSaveUrl, onClose, children, ...rest } = props;

    //Form Code & Path  
    const menu = menuInfo?.[0];
    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    //그리드 State & ref
    const [dataList1, setDataList1] = useState<any[]>([]);
    const grid1 = useRef(null);

    //파일 State
    const [excelFile, setExcelFile] = useState([]);

    //버튼 disable State
    const [whenFileUpload, setWhenFileUpload] = useState(false);
    const [whenLoad, setWhenLoad] = useState(false);
    const [whenCheck, setWhenCheck] = useState(false);

    const excelInputRef = useRef<HTMLInputElement>(null);

    //Custom Hooks & Store     
    const { gridReady, gridInfo, columnInfo, columnJson } = useGridInfo(menu.MENUID);

    const hideButtons = hideButton || [];
    const actionButtons = [
        ...((menu?.PERM_UP_YN == 'Y' && !hideButtons.includes('EXCEL_BTN_DOWNLOAD')) ? [{ key: 'EXCEL_BTN_DOWNLOAD', text: 'EXCEL_BTN_DOWNLOAD', className: 'excel-download-btn' }] : []),
        ...((menu?.PERM_UP_YN == 'Y' && !hideButtons.includes('EXCEL_BTN_LOAD')) ? [{ key: 'EXCEL_BTN_LOAD', text: 'EXCEL_BTN_LOAD', className: 'excel-load-btn', disabled: !whenFileUpload }] : []),
        ...((menu?.PERM_UP_YN == 'Y' && !hideButtons.includes('EXCEL_BTN_CHECK')) ? [{ key: 'EXCEL_BTN_CHECK', text: 'EXCEL_BTN_CHECK', className: 'excel-check-btn', disabled: !whenLoad }] : []),
        ...((menu?.PERM_UP_YN == 'Y' && !hideButtons.includes('EXCEL_BTN_SAVE')) ? [{ key: 'EXCEL_BTN_SAVE', text: 'EXCEL_BTN_SAVE', className: 'excel-save-btn', disabled: !whenCheck }] : []),
        { key: 'BTN_CLOSE', text: 'BTN_CLOSE', className: 'close-btn' },
    ];

    const createHeaderMapping = (columns: any[]) => {
        const mapping: { [key: string]: string } = {};
        const filteredColumns = columns.filter(col => col.GRIDID && col.GRIDID == grid_id);

        filteredColumns.forEach(col => {
            if (col.COLUMNID && col.COLUMN_1LV_GLSRNM) {
                mapping[col.COLUMN_1LV_GLSRNM] = col.COLUMNID;
            }
        });

        return mapping;
    };

    const handleButtonClick = async (e: any, action: string, text?: string) => {
        const actionFunc = buttonAction[action];
        if (actionFunc) {
            await actionFunc(action);
        }
    };

    const buttonAction = {
        //다운로드
        EXCEL_BTN_DOWNLOAD: (action) => {
            if (menuInfo[0]?.PERM_UP_YN === 'N') return;

            fn_downloadExcel(grid1.current.instance(), menu.MENUID);
        },
        //엑셇 불러오기
        EXCEL_BTN_LOAD: async (action) => {
            try {
                if (menuInfo[0]?.PERM_UP_YN === 'N') return;

                const fd = new FormData();
                if (excelFile.length > 0) {
                    Object.values(excelFile).forEach((file) => fd.append("file", file));
                    const headerMapping = createHeaderMapping(columnInfo);

                    const response = await postFormDataApi('/api/EXCEL_UPLOAD', {
                        A_HEADER_MAPPING: JSON.stringify(headerMapping),
                    }, fd, menu.MENUID, "BTN_UPLOAD")
                    if (response.ErrorCode === 0) {
                        const searchList = response.outds1;

                        setDataList1(searchList);
                        setWhenLoad(true);
                        setWhenCheck(false);
                    }
                    else {
                        showToast(response.ErrorMsg, 'error', 3000);
                        setWhenLoad(false);
                        setWhenCheck(false);
                    }
                }
                else {
                    showToast(message('ERROR') + `: ` + message('EXCEL_FILE'), 'error', 3000);
                }
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
            }
        },
        //유효성검증
        EXCEL_BTN_CHECK: async (action) => {
            try {
                if (menuInfo[0]?.PERM_UP_YN === 'N') return;

                if (excelCheckUrl) {
                    const response = await postApi(excelCheckUrl, {
                        JSON_DATA: JSON.stringify(dataList1),
                    }, menu.MENUID, "BTN_UPLOAD");

                    if (response.ErrorCode === 0) {
                        const checkList = response.outds1;
                        setDataList1(checkList);

                        const hasInvalidData = checkList.some(item => item.VALID_YN == 'N');
                        if (!hasInvalidData) {
                            showToast(message(response.ErrorMsg), 'success', 3000);
                            setWhenCheck(true);
                        } else {
                            showToast(message('EXCEL_VALID'), 'warning', 3000);
                            setWhenCheck(false);
                        }
                    }
                    else {
                        showToast(response.ErrorMsg, 'error', 3000);
                    }
                }
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
            }
        },
        //저장
        EXCEL_BTN_SAVE: async (action) => {
            try {
                if (menuInfo[0]?.PERM_UP_YN === 'N') return;

                if (excelSaveUrl) {
                    const response = await postApi(excelSaveUrl, {
                        JSON_DATA: JSON.stringify(dataList1),
                    }, menu.MENUID, "BTN_UPLOAD");

                    if (response.ErrorCode === 0) {
                        showToast(response.ErrorMsg, 'success', 3000);
                    } else {
                        showToast(response.ErrorMsg, 'error', 3000);
                    }
                }
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
            }
        },
        //닫기
        BTN_CLOSE: async (action) => {
            onClose();
        },
    }

    const gridEventHandlers1 = {
        onSaving: async (e: any) => {
            //DevExtreme 기본 로직 취소
            e.cancel = true;

            //변경사항 없으면 종료
            if (!e.changes.length) {
                return;
            }

            try {
                const batch = e.changes;

                setDataList1(prevList => {
                    let updatedList = [...prevList];

                    batch.forEach(change => {
                        const key = change.key;
                        const data = change.data;

                        const index = updatedList.findIndex(item => {
                            return keyValue.every(field => {
                                if (typeof key === 'object' && key !== null) {
                                    return item[field] === key[field];
                                }
                                else if (keyValue.length === 1) {
                                    return item[field] === key;
                                }

                                return false;
                            });
                        });

                        if (change.type === 'update' && index !== -1) {
                            updatedList[index] = {
                                ...updatedList[index],
                                ...data
                            };
                        }
                        else if (change.type === 'insert') {
                            updatedList.push({
                                ...key,
                                ...data
                            });
                        }
                        else if (change.type === 'remove' && index !== -1) {
                            updatedList.splice(index, 1);
                        }
                    });

                    return updatedList;
                });
            }
            catch (ex) {
                showToast(`에러: ${ex}`, 'error', 3000);
            }
        }
    };

    //파일 선택 
    const handleChangeExcelFile = (e) => {
        setDataList1([]);

        setExcelFile(e.target.files);
        setWhenFileUpload(true);    //활성화
        setWhenLoad(false);         //비활성화
        setWhenCheck(false);        //비활성화
    }

    //파일 버튼 클릭 시 초기화 
    const handleClickButton = () => {
        if (excelInputRef.current) {
            excelInputRef.current.value = '';
        }

        setExcelFile([]);
        setDataList1([]);
        setWhenFileUpload(false);   //비활성화
        setWhenLoad(false);         //비활성화
        setWhenCheck(false);        //비활성화
    };

    return (
        <Loading loading={!gridReady}>
            <div className='detail-btn topbar'>
                <input type="file" ref={excelInputRef} id="excel_file" accept=".xlsx, .xlsm, .xls" onClick={handleClickButton} onChange={handleChangeExcelFile} />

                <div className='topbtn right'>
                    {actionButtons.map(({ key, text, className, disabled }) => {
                        const childrenArray = Array.isArray(children) ? children : [children];
                        const addButton = key === 'BTN_CLOSE' ? childrenArray : null;

                        return (
                            <React.Fragment key={key}>
                                {addButton ? addButton : null}
                                <SXButton key={key} className={className} buttonText={glossary(text)} buttonKey={key} onButtonAction={handleButtonClick} disabled={disabled} />
                            </React.Fragment>
                        )
                    })}
                </div>
            </div>

            <div className='detail-container'>
                <div className='condition'>
                    <SXDataGrid
                        ref={grid1}
                        menu_id={menu.MENUID}
                        grid_id={grid_id}
                        gridInfo={gridInfo}
                        columnInfo={columnInfo}
                        columnJson={columnJson}
                        dataSource={dataList1}
                        menuInfo={menuInfo}

                        {...gridEventHandlers1}
                        fixedHeight={gridHeight}
                    />
                </div>
            </div>
        </Loading>
    );
}
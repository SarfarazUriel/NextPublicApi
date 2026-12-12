//**********************************
// Page        : 다국어 팝업
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import DataGrid, { Column, Scrolling, Sorting, Editing } from 'devextreme-react/data-grid';
import { Loading } from '@/app/Common';

//Utils 
import i18n from '@/utils/Helper/i18n';
import { postApi, showToast } from '@/utils';

//Types
import { PopupLangProps } from '@/types';

export default function PopupLang(props: PopupLangProps) {
    const { columnName, tableName, valueSet, menuInfo, onSelect, ...rest } = props;

    //Form Code & Path  
    const menu_id = menuInfo[0]?.MENUID;
    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    const [loading, setLoading] = useState(true);

    //그리드 & 컬럼 State 
    const [dataList1, setDataList1] = useState<any[]>([]);
    const [gridColumns, setGridColumns] = useState<any[]>([]);

    //다국어 State
    const [langList1, setLangList1] = useState<any[]>([]);

    //Mount시 조회
    useEffect(() => {
        const init = async () => {
            setLoading(false);

            try {
                await SearchGrid()
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
            }
            finally {
                setLoading(true);
            }
        }

        init();
    }, []);

    async function SearchGrid() {
        const response = await postApi('/api/POPUP_LANGUAGE', {
            TARGET_COLUMN: columnName,
            TABLE_NAME: tableName,
            JSON_DATA: JSON.stringify(valueSet)
        }, menu_id, 'BTN_SEARCH');

        if (response.ErrorCode === 0) {
            const dataList1 = response.outds1;
            const langList1 = response.outds2;

            setDataList1(dataList1);
            setLangList1(langList1);

            const columns: any[] = [];

            columns.push({
                dataField: 'COLUMN_NAME',
                caption: glossary('COLUMN_NAME'),
                allowEditing: false,
            });

            langList1.forEach((lang: any) => {
                const langCode = lang.LANGCD;

                columns.push({
                    dataField: langCode,
                    caption: lang.LANGNM,
                    dataType: 'string',
                    allowEditing: menuInfo[0]?.PERM_SAVE_YN === 'Y' ? true : false,
                });
            });

            setGridColumns(columns);
        }
        else {
            showToast(response.ErrorMsg, 'error', 3000);
        }
    }

    const gridEventHandlers = {
        onSaving: async (e: any) => {
            //DevExtreme 기본 로직 취소
            e.cancel = true;

            //변경사항 없으면 종료
            if (!e.changes.length) {
                return;
            }

            try {
                const batch = e.changes;
                const batchData = batch.map(item => ({
                    TRANTYPE: item?.type.toUpperCase(),
                    ...item?.key,
                    ...item?.data
                }))

                const response = await postApi('/api/POPUP_PUT_LANGUAGE', {
                    TARGET_COLUMN: columnName,
                    TABLE_NAME: tableName,
                    JSON_DATA: JSON.stringify(batchData)
                }, menu_id, "BTN_SAVE");

                if (response.ErrorCode != 0) {
                    showToast(response.ErrorMsg, 'error', 3000);
                    return;
                }

                //성공메세지
                showToast(message(response.ErrorMsg), 'success', 3000);
                e.component.cancelEditData();

                //데이터 전송
                if (props.onSelect) {
                    if (columnName != null && columnName != '') {
                        const currentLang = i18n.language.substring(0, 2).toUpperCase();
                        const currentValue = batchData[0][currentLang]

                        onSelect(currentValue);
                    }
                    else {
                        const resultRecord: Record<string, any> = {};

                        batchData.forEach(item => {
                            const columnCode = item.COLUMN_CODE;
                            const currentLang = i18n.language.substring(0, 2).toUpperCase();
                            const langValue = item[currentLang];

                            if (columnCode) {
                                resultRecord[columnCode] = langValue;
                            }
                        });

                        props.onSelect(resultRecord);
                    }
                }
            }
            catch (ex) {
                showToast(`에러: ${ex}`, 'error', 3000);
            }
        }
    };

    return (
        <Loading loading={!loading}>
            <div className='detail-container'>
                <div className='condition'>
                    <DataGrid
                        dataSource={dataList1}

                        width={'100%'}

                        showBorders={true}
                        showColumnLines={true}
                        repaintChangesOnly={false}

                        allowColumnReordering={true}
                        allowColumnResizing={true}
                        columnResizingMode={'widget'}
                        columnAutoWidth={false}

                        {...gridEventHandlers}
                    >
                        <Sorting mode="multiple" />
                        <Scrolling
                            mode="virtual"
                            rowRenderingMode="virtual"
                            columnRenderingMode="virtual"
                        />
                        <Editing
                            mode="batch"
                            allowAdding={false}
                            allowUpdating={menuInfo[0]?.PERM_SAVE_YN == 'Y' ? true : false}
                            allowDeleting={false}
                            selectTextOnEditStart={false}
                            startEditAction={'click'}
                            useIcons={true}
                        />

                        {gridColumns.map((col: any) => (
                            <Column
                                key={col.dataField}
                                dataField={col.dataField}
                                caption={col.caption}
                                dataType={col.dataType}
                                allowEditing={col.allowEditing}
                                width={130}
                            />
                        ))}
                    </DataGrid>
                </div>
            </div>
        </Loading>
    );
}
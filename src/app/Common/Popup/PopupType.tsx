//**********************************
// Page        : 유형코드 팝업
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import DataGrid, { Column, Scrolling, Sorting, FilterRow } from 'devextreme-react/data-grid';
import { Loading } from '@/app/Common';

//Utils 
import { postApi, showToast } from '@/utils';

//Hooks
import { useGridInfo } from '@/hooks';

//Types
import { PopupTypeProps } from '@/types';

export default function PopupType(props: PopupTypeProps) {
    const { dataSource, onSelect, ...rest } = props;

    //그리드 State & ref
    const grid1 = useRef(null);

    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    //그리드 이벤트
    const gridEventHandlers = {
        onRowDblClick: (e: any) => {
            if (onSelect) {
                onSelect(e.data);
            }
        }
    };

    return (
        <div className='detail-container'>
            <div className='condition'>
                <DataGrid
                    dataSource={dataSource}

                    width={'100%'}
                    height={450}

                    showBorders={true}
                    showColumnLines={true}
                    repaintChangesOnly={false}

                    allowColumnReordering={true}
                    allowColumnResizing={true}
                    columnResizingMode={'widget'}
                    columnAutoWidth={false}

                    {...gridEventHandlers}
                >
                    {/* <FilterRow visible={true} /> */}
                    <Sorting mode="multiple" />
                    <Scrolling
                        mode="virtual"
                        rowRenderingMode="virtual"
                        columnRenderingMode="virtual"
                    />

                    <Column
                        key={"TYPECD"}
                        dataField={"TYPECD"}
                        caption={glossary("TYPECD")}
                        dataType={"string"}
                        allowEditing={false}
                        width={130}
                    />

                    <Column
                        key={"TYPENM"}
                        dataField={"TYPENM"}
                        caption={glossary("TYPENM")}
                        dataType={"string"}
                        allowEditing={false}
                        width={250}
                    />
                </DataGrid>
            </div>
        </div>
    );
}
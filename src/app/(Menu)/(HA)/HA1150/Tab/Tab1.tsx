//**********************************
// Page        : 개인정보등록 - 어학
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useEffect, useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXDataGrid } from '@/components';

//Utils 
import { postApi, showToast } from '@/utils';

//Hooks
import { useDataInfo } from '@/hooks';

//Types
import { TabFormProps } from '@/types';

export default function Tab1(props: TabFormProps) {
    const { selectData, conditionData, formInfoProps, dataSource, children } = props;
    const { menuInfo, menuExInfo, gridInfo, columnInfo, columnJson, typeInfo } = formInfoProps;

    //Form Code & Path  
    const menu_id = menuInfo[0]?.MENUID;
    const api_path = (view: string) => `/api/${menu_id}_${view}`;
    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    //그리드 ref
    const tabGrid1 = useRef(null);

    //#region 그리드 이벤트
    const tabGridEventHandlers1 = {
        onSaving: async (e: any) => {
            //DevExtreme 기본 로직 취소
            e.cancel = true;

            //변경사항 없으면 종료
            if (!e.changes.length) {
                return;
            }

            try {
                const batch = e.changes;
                const dataToSend = {
                    JSON_DATA: JSON.stringify(
                        batch.map(item => ({

                            TRANTYPE: item?.type.toUpperCase(),

                            ...(item.type.toUpperCase() !== 'INSERT' && { ...item?.key }),
                            ...item?.data,
                            EMP_NO: selectData.EMP_NO,
                        }))
                    )
                };

                const response = await postApi(api_path('UPD03'), dataToSend, menu_id, "BTN_SAVE");

                if (response.ErrorCode != 0) {
                    showToast(response.ErrorMsg, 'error', 3000);
                    return;
                }

                e.component.cancelEditData();
                showToast(response.ErrorMsg, 'success', 3000);
            }
            catch (ex) {
                showToast(`에러: ${ex}`, 'error', 3000);
            }
        }
    };

    return (
        <SXDataGrid
            ref={tabGrid1}
            menu_id={menu_id}
            grid_id={2}
            gridInfo={gridInfo}
            columnInfo={columnInfo}
            columnJson={columnJson}
            dataSource={dataSource}
            menuInfo={menuInfo}
            typeInfo={typeInfo}

            {...tabGridEventHandlers1}
        />
    )
}
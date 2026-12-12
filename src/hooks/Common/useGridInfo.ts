//**********************************
// Page        : 그리드 커스텀 훅
// Creator     : Choi Sung il
//**********************************

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { postApi, showToast } from "@/utils";

export const useGridInfo = (menu_id: string) => {
    const { t: message } = useTranslation('MESSAGE');

    const [gridReady, setGridReady] = useState(false);
    const [gridInfo, setGridInfo] = useState<any[]>([]);
    const [columnInfo, setColumnInfo] = useState<any[]>([]);
    const [columnJson, setColumnJson] = useState<any[]>([]);

    useEffect(() => {
        //언마운트 확인용
        let isMounted = true;

        const init = async () => {
            //로딩 시작
            setGridReady(false);

            try {
                const response = await postApi('/api/ZMSERVICE_GRIDINFO', {
                    A_MENUID: menu_id,
                    A_GRIDID: "",
                });

                if (isMounted && response.ErrorCode === 0) {
                    setGridInfo(response.outds1);       //그리드 정보
                    setColumnInfo(response.outds2);     //컬럼 정보
                    setColumnJson(response.outds3);     //컬럼 JSON 정보
                }
                else {
                    showToast(response.ErrorMsg, 'error', 3000);
                }
            }
            catch (error) {
                showToast(error, 'error', 3000);
            }
            finally {
                //마운트 상태에서만 상태 변경
                if (isMounted) setGridReady(true);
            }
        };

        init();

        return () => {
            //언마운트 시 상태 변경 방지
            isMounted = false;
        };
    }, [menu_id]);

    return { gridReady, gridInfo, columnInfo, columnJson };
};
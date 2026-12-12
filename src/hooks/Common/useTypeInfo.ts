//**********************************
// Page        : 공통코드 커스텀 훅
// Creator     : Choi Sung il
//**********************************

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { postApi, showToast } from "@/utils";

export const useTypeInfo = (menu_id: string, type_list: any[]) => {
    const { t: message, i18n } = useTranslation("MESSAGE");

    const [typeReady, setTypeReady] = useState(false);
    const [typeInfo, setTypeInfo] = useState<{ [key: string]: any[] }>({});

    useEffect(() => {
        //언마운트 확인용
        let isMounted = true;

        const init = async () => {
            //로딩 시작
            setTypeReady(false);

            try {
                const response = await postApi('/api/ZMSERVICE_TYPEINFO', {
                    A_MENUID: menu_id,
                    A_TYPELIST: JSON.stringify(type_list),
                });

                if (isMounted && response.ErrorCode === 0) {
                    const groupedData: { [key: string]: any[] } = response.outds1.reduce((acc, item) => {
                        const classId = item.CLASSID;

                        if (!acc[classId]) {
                            acc[classId] = [];
                        }

                        acc[classId].push(item);

                        return acc;
                    }, {});

                    //상태 업데이트
                    setTypeInfo(prev => ({
                        ...prev,
                        ...groupedData,
                    }));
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
                if (isMounted) setTypeReady(true);
            }
        };

        init();

        return () => {
            //언마운트 시 상태 변경 방지
            isMounted = false;
        };
    }, [menu_id, type_list]);

    return { typeReady, typeInfo };
};
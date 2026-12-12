//**********************************
// Page        : 메뉴 커스텀 훅
// Creator     : Choi Sung il
//**********************************

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { postApi, showToast } from "@/utils";

export const useMenuInfo = (menu_id: string) => {
    const { t: message } = useTranslation('MESSAGE');

    const [menuReady, setMenuReady] = useState(false);
    const [menuInfo, setMenuInfo] = useState<any[]>([]);
    const [menuExInfo, setMenuExInfo] = useState<any[]>([]);

    useEffect(() => {
        //언마운트 확인용
        let isMounted = true;

        const init = async () => {
            //로딩 시작
            setMenuReady(false);

            try {
                const response = await postApi('/api/ZMSERVICE_MENULIST', {
                    A_MENUID: menu_id
                });

                //응답 성공
                if (isMounted && response.ErrorCode === 0) {
                    setMenuInfo(response.outds1);       //메뉴 정보
                    setMenuExInfo(response.outds2);     //메뉴 확장 정보  
                }
                else {
                    showToast(response.ErrorMsg, 'error', 3000);
                }
            }
            catch (error) {
                showToast(error, 'error', 3000);
            }
            finally {
                if (isMounted) {
                    //로딩 완료 처리
                    setMenuReady(true);
                }
            }
        };

        init();

        return () => {
            //언마운트 시 상태 업데이트 방지
            isMounted = false;
        };
    }, [menu_id]);

    return { menuReady, menuInfo, menuExInfo };
};
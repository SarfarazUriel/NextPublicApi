//**********************************
// Page        : 메세지 커스텀 훅
// Creator     : Choi Sung il
//**********************************

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { loadMessage } from '@/utils';

export function useMessageInfo(menu_id?: string) {
    const [messageReady, setMessageReady] = useState(false);

    const { t: message, i18n } = useTranslation("MESSAGE");

    useEffect(() => {
        //언마운트 확인용
        let isMounted = true;

        const init = async () => {
            //로딩 시작
            setMessageReady(false);

            try {
                //메시지 불러오기
                await loadMessage(menu_id);
            }
            catch (error) {
                console.error('메시지 로딩 실패:', error);
            }
            finally {
                //로딩 완료 처리
                if (isMounted) {
                    setMessageReady(true);
                }
            }
        };

        init();

        return () => {
            //언마운트 시 상태 업데이트 방지
            isMounted = false;
        };
    }, [i18n.language]);

    return { messageReady, message };
}
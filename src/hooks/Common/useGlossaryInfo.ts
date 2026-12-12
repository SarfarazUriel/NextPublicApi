//**********************************
// Page        : 용어 커스텀 훅
// Creator     : Choi Sung il
//**********************************

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { loadGlossary } from '@/utils';

export function useGlossaryInfo(menu_id?: string) {
    const [glossaryReady, setGlossaryReady] = useState(false);

    const { t: glossary, i18n } = useTranslation("GLOSSARY");

    useEffect(() => {
        //언마운트 확인용
        let isMounted = true;

        const init = async () => {
            //로딩 시작
            setGlossaryReady(false);

            try {
                await loadGlossary(menu_id);
            }
            catch (error) {
                console.error('용어집 로딩 실패:', error);
            }
            finally {
                //마운트 상태일 때만 업데이트
                if (isMounted) setGlossaryReady(true);
            }
        };

        init();

        return () => {
            //언마운트 시 상태 업데이트 방지
            isMounted = false;
        };
    }, [i18n.language]);

    return { glossaryReady, glossary };
}
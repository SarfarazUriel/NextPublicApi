//**********************************
// Page        : 다국어 공통모듈
// Creator     : Choi Sung il 
//**********************************

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

/** i18next 초기화 */
i18n
    .use(LanguageDetector)
    .use(initReactI18next)                          // react-i18next 바인딩    
    .init({
        load: 'languageOnly',
        detection: {
            order: ['localStorage', 'navigator'],
            lookupLocalStorage: 'i18nextLng',
            caches: ['localStorage'],
        },
        //fallbackLng: false,                         // 기본 언어: 영문 (한국어 변경 시 i18n 번역에 일부 문제 발생)
        debug: true,                                // 디버그 모드 (개발 시 유용)
        resources: {},                              // 초기 리소스 없음 (동적 로딩 전제)
        ns: [],                                     // 초기 네임스페이스 없음 (동적 추가 예정)
        initImmediate: true,                        // 초기화 비동기 진행
        interpolation: {
            escapeValue: false,                     // React에서는 XSS 보호를 react가 담당하므로 비활성화
        },
        react: {
            useSuspense: true                       // 로딩 컴포넌트 사용을 위한 서스펜스 활성화
        }
    });

export default i18n;

//**********************************
// Page        : 화면 커스텀 훅
// Creator     : Choi Sung il
//**********************************

import { useState, useEffect } from 'react';

import { useTranslation } from 'react-i18next';

import { postApi, i18n, showToast } from "@/utils";

export const useFormInfo = (menu_id: string, type_list?: any[]) => {

    const lang_cd = i18n.language;
    const { t: glossary } = useTranslation('GLOSSARY');
    const { t: message } = useTranslation('MESSAGE');

    const [loading, setLoading] = useState(false);

    const [menuInfo, setMenuInfo] = useState<any[]>([]);
    const [menuExInfo, setMenuExInfo] = useState<any[]>([]);

    const [gridInfo, setGridInfo] = useState<any[]>([]);
    const [columnInfo, setColumnInfo] = useState<any[]>([]);
    const [columnJson, setColumnJson] = useState<any[]>([]);

    const [typeInfo, setTypeInfo] = useState<any[]>([]);

    useEffect(() => {
        //언마운트 확인용
        let isMounted = true;

        const init = async () => {
            setLoading(false);

            try {
                const response = await postApi('/api/ZMSERVICE_MENUINFO', {
                    A_MENUID: menu_id,
                    A_TYPELIST: JSON.stringify(type_list ?? []),
                }, menu_id, "OPEN");

                if (response.ErrorCode == 0) {
                    //메뉴 정보 
                    setMenuInfo(response.outds1);

                    //메뉴 확장정보 
                    setMenuExInfo(response.outds2);

                    //그리드 설정정보 
                    setGridInfo(response.outds3);

                    //그리드 컬럼정보 
                    setColumnInfo(response.outds4);

                    //그리드 컬럼 JSON 정보
                    setColumnJson(response.outds5);

                    //공통코드 정보 
                    const groupedData: { [key: string]: any[] } = response.outds6.reduce((acc, item) => {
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

                    //용어 정보
                    const glossaryList = response.outds7;
                    const glossaryMap: Record<string, Record<string, string>> = {};

                    glossaryList.forEach((item: any) => {
                        if (!glossaryMap[item.LANGCD]) {
                            glossaryMap[item.LANGCD] = {};
                        }

                        glossaryMap[item.LANGCD][item.GLSRCD] = item.GLSRNM;
                    });

                    for (const langcd in glossaryMap) {
                        if (Object.prototype.hasOwnProperty.call(glossaryMap, langcd)) {
                            const glossaryData = glossaryMap[langcd];

                            // lang_code(KO, EN, JP 등)에 맞는 번들에 데이터 추가
                            i18n.addResourceBundle(langcd, "GLOSSARY", glossaryData, false, false);
                        }
                    }

                    //메세지 정보
                    const messageList = response.outds8;
                    const messageMap: Record<string, Record<string, string>> = {};

                    messageList.forEach((item: any) => {
                        if (!messageMap[item.LANGCD]) {
                            messageMap[item.LANGCD] = {};
                        }

                        messageMap[item.LANGCD][item.MSGCD] = item.MSGNM;
                    });

                    for (const langcd in messageMap) {
                        if (Object.prototype.hasOwnProperty.call(messageMap, langcd)) {
                            const glossaryData = messageMap[langcd];

                            // lang_code(KO, EN, JP 등)에 맞는 번들에 데이터 추가
                            i18n.addResourceBundle(langcd, "MESSAGE", glossaryData, false, false);
                        }
                    }
                }
                else {
                    showToast(response.ErrorMsg, 'error', 3000);
                }
            }
            catch (error) {
                showToast(error, 'error', 3000);
            }
            finally {
                //로딩 완료 처리
                if (isMounted) {
                    setLoading(true);
                }
            }
        };

        init();

        return () => {
            //언마운트 시 상태 업데이트 방지
            isMounted = false;
        };
    }, [menu_id, lang_cd]);

    return {
        loading,
        menuInfo,
        menuExInfo,
        gridInfo,
        columnInfo,
        columnJson,
        typeInfo,
        glossary,
        message,
    };
};
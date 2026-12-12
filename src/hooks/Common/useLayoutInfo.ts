//**********************************
// Page        : 레이아웃 커스텀 훅
// Creator     : Choi Sung il
//**********************************

import { useState, useEffect } from 'react';

import { postApi, i18n, showToast } from "@/utils";

export const useLayoutInfo = () => {
    const lang_cd = i18n.language;

    const [userInfo, setUserInfo] = useState<any[]>([]);

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        //언마운트 확인용
        let isMounted = true;

        const init = async () => {
            setLoading(false);

            try {
                const response = await postApi('/api/ZMSERVICE_LAYOUTINFO', {});

                if (response.ErrorCode == 0) {
                    //사용자 정보
                    setUserInfo(response.outds1);

                    //용어 정보
                    const glossaryList = response.outds2;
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
                    const messageList = response.outds3;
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
                    setUserInfo([]);
                }
            }
            catch (error) {
                setUserInfo([]);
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
    }, [lang_cd]);

    return {
        loading,
        userInfo
    };
};
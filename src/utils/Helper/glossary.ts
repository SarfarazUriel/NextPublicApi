//**********************************
// Page        : 용어정보 공통모듈
// Creator     : Choi Sung il
//**********************************

import { postApi, i18n } from "@/utils";

export async function loadGlossary(menu_id?: string) {
    const lang_cd = i18n.language;

    try {
        const response = await postApi("/api/ZMSERVICE_GLOSSARY", {
            A_MENUID: menu_id,
        });

        if (response.ErrorCode !== 0) {
            throw new Error(`용어 조회 실패, 코드: ${response.ErrorCode}`);
        }

        const glossaryList = response.outds1;
        if (!Array.isArray(glossaryList)) {
            throw new Error('용어 데이터가 올바르지 않습니다.');
        }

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
    } catch (error) {
        console.error("용어 로딩 실패:", error);
    }
}
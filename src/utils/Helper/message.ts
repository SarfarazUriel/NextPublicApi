//**********************************
// Page        : 메세지 공통모듈
// Creator     : Choi Sung il
//**********************************

import { postApi, i18n } from "@/utils";

/**
 * 메시지를 로드하여 i18n에 추가합니다.
 * @returns {Promise<void>}
 * @throws {Error} 메시지 조회 실패 시 에러를 발생시킵니다.
 **/
export async function loadMessage(menu_id?: string) {
    try {
        const response = await postApi("/api/ZMSERVICE_MESSAGE", {
            A_MENUID: menu_id,
        });

        if (response.ErrorCode !== 0) {
            throw new Error(`메시지 조회 실패, 코드: ${response.ErrorCode}`);
        }

        const messageList = response.outds1;
        if (!Array.isArray(messageList)) {
            throw new Error('메시지 데이터가 올바르지 않습니다.');
        }

        const messageMap: Record<string, Record<string, string>> = {};

        messageList.forEach((item: any) => {
            if (!messageMap[item.LANGCD]) {
                messageMap[item.LANGCD] = {};
            }

            // 이제 안전하게 메시지 코드를 할당합니다.
            messageMap[item.LANGCD][item.MSGCD] = item.MSGNM;
        });

        for (const langcd in messageMap) {
            if (Object.prototype.hasOwnProperty.call(messageMap, langcd)) {
                const messageData = messageMap[langcd];

                // lang_code(KO, EN, JP 등)에 맞는 번들에 데이터 추가
                i18n.addResourceBundle(langcd, "MESSAGE", messageData, false, false);
            }
        }
    } catch (error) {
        console.error("메시지 로딩 실패:", error);
    }
}
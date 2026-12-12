//**********************************
// Page        : Devextreme Localization 
// Creator     : Choi Sung il
//**********************************

import { loadMessages, locale } from 'devextreme/localization';

export async function setDevLocale(languageCode: string) {
    const langCd = languageCode.toLowerCase();
    let messages: any = null;

    //Dev지원 언어 동적 Import
    try {
        const dxMessages = await import(`devextreme/localization/messages/${langCd}.json`);

        loadMessages(dxMessages.default || dxMessages);
    }
    catch (error) {
        //Dev 미지원 언어 DevLocale에 번역 후 Import 
        try {
            const customMessages = await import(`@/utils/DevLocale/${langCd}.json`);
            messages = customMessages.default || customMessages;
        }
        catch (customError) {
            locale('en');
            return;
        }

        if (messages) {
            loadMessages(messages);
        }
    }

    locale(langCd);
}
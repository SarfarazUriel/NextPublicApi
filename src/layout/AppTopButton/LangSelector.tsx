//**********************************
// Page        : 레이아웃 Topbar - LangSelector
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import Loading from '@/app/Common/Loading/Loading';
import { SXSelectBox } from '@/components';

//Utils 
import i18n from '@/utils/Helper/i18n';
import { showToast, postApi, setDevLocale } from '@/utils';

const LangSelector = () => {
    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    const [langOptions, setLangOptions] = useState([]);
    const [selectedLang, setSelectedLang] = useState(null);

    useEffect(() => {
        const init = async () => {
            if (selectedLang) {
                const langCode = selectedLang.TYPECD;

                setDevLocale(langCode);
                i18n.changeLanguage(langCode);
            }
        }

        init();
    }, [selectedLang]);

    //최초 마운트 시 
    useEffect(() => {
        const init = async () => {
            try {
                const response = await postApi('/api/ZMSERVICE_LANGUAGE', {});

                if (response.ErrorCode === 0 && response.outds1) {
                    const langValue = response.outds1.map(item => ({
                        TYPECD: item.LANGCD,
                        TYPENM: item.LANGNM
                    }));

                    setLangOptions(langValue);

                    //기본 언어 설정
                    const currentLang = i18n.language.toUpperCase();
                    let initialLang = langValue.find(opt => opt.TYPECD == currentLang);

                    setTimeout(() => {
                        setSelectedLang(initialLang);
                    }, 100);
                }
                else {
                    showToast(response.ErrorMsg, 'error', 3000);
                }
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, "error", 3000);
            }
        };

        init();
    }, []);

    if (!selectedLang) {
        return <Loading loading={true} />;
    }

    return (
        <SXSelectBox
            value={selectedLang.TYPECD}
            onValueChanged={(e) => {
                const selected = langOptions.find(opt => opt.TYPECD == e.value);

                if (selected) {
                    setSelectedLang(selected);
                }
            }}
            dataSource={langOptions}
        />
    );
}

export default LangSelector;
//**********************************
// Page        : Custom LangButton 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

//DevExtreme
import { SXPopup } from '@/components';
import { PopupLang } from '@/app/Common';

//Utils 
import { postApi, showToast } from '@/utils';

export default function LangButton({ tableName, valueSet, menuInfo, onSelect }) {

    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    const [showPopup, setShowPopup] = useState(false);

    const handleButtonClick = useCallback(() => {
        setShowPopup(true);
    }, []);

    const handlePopupSave = (value: Record<string, any>) => {
        if (onSelect) {
            onSelect(value);
        }

        setShowPopup(false);
    }

    const handlePopupHiding = () => {
        setShowPopup(false);
    }

    const renderButton = () => {
        return (
            <button
                className='lang-switch'
                onClick={handleButtonClick}
                style={{ display: valueSet.READONLY == false ? 'none' : 'block' }}
            >
                {glossary('LANGUAGE')}
            </button>
        );
    };

    return (
        <>
            {renderButton()}

            {showPopup && (
                <SXPopup
                    title={glossary('LANGUAGE')}
                    width={810}
                    height={400}
                    visible={showPopup}
                    onHiding={handlePopupHiding}
                >
                    <PopupLang
                        tableName={tableName}
                        valueSet={valueSet}
                        menuInfo={menuInfo}
                        onSelect={handlePopupSave}
                    />
                </SXPopup>
            )}
        </>
    );
}
//**********************************
// Page        : Custom TextArea 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

//DevExtreme
import { TextArea } from 'devextreme-react/text-area';
import { SXPopup } from '@/components';
import PopupLang from '@/app/Common/Popup/PopupLang'

//Utils 
import { postApi, showToast } from '@/utils';

//Types
import { SXTextLangAreaProps } from '@/components/TextLangArea/SXTextLangArea.d'

const SXTextLangArea = (props: SXTextLangAreaProps) => {
    const { name, className, value, onValueChanged, read, tableName, valueSet, menuInfo, onSelect, ...rest } = props;

    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    const [showPopup, setShowPopup] = useState(false);

    //버튼 클릭 이벤트
    const handleButtonClick = useCallback(async (e: any) => {
        setShowPopup(true)
    }, []);

    //팝업 저장시 상위페이지로 데이터 전달 
    const handlePopupSave = (value: string) => {
        if (onSelect) {
            onSelect(value);
        }

        setShowPopup(false);
    }

    return (
        <>
            <div className="textbox-wrap">
                <TextArea
                    name={name}
                    className={className}
                    value={value}
                    onValueChanged={onValueChanged}
                    readOnly={read == "Y" ? true : false}

                    {...rest}
                />

                <img
                    src="/image/content/btn_language.png"
                    alt="search"
                    className="textbox-icon"
                    onClick={handleButtonClick}
                    style={{ display: valueSet.READONLY == false ? 'none' : 'block' }}
                />
            </div>

            {/* 유형코드 팝업 */}
            {showPopup && (
                <SXPopup
                    title={glossary('LANGUAGE')}
                    width={810}
                    height={250}
                    visible={showPopup}
                    onHiding={() => setShowPopup(false)}
                >
                    <PopupLang
                        columnName={name}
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

export default SXTextLangArea;

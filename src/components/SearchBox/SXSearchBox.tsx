//**********************************
// Page        : Custom TextBox 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

//DevExtreme
import { TextBox } from 'devextreme-react/text-box';
import { Button, type ButtonTypes } from 'devextreme-react/button';
import { SXPopup } from '@/components';
import PopupType from '@/app/Common/Popup/PopupType'

//Utils 
import { postApi, showToast } from '@/utils';

//Types
import { SXSearchBoxProps } from '@/components/SearchBox/SXSearchBox.d'
import { json } from 'stream/consumers';

const SXSearchBox = (props: SXSearchBoxProps) => {
    const { widthCd, widthNm, typeValue, value1, value2, onValueChanged1, onValueChanged2, jsonfilter, isValid, readOnly, ...rest } = props;

    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    const api_path = (view: string) => `/api/POPUP_TYPE_${view}`;

    const [showPopup, setShowPopup] = useState(false);
    const [dataList1, setDataList1] = useState<any[]>([]);

    //Mount
    useEffect(() => {
        const init = async () => {
            try {
                const response = await postApi(api_path(typeValue), {
                    JSON_DATA: JSON.stringify(jsonfilter)
                });

                if (response.ErrorCode === 0) {
                    setDataList1(response.outds1);
                }
                else {
                    showToast(response.ErrorMsg, 'error', 3000);
                }
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
            }
        }

        init();
    }, [jsonfilter]);

    //버튼 클릭 이벤트
    const handleButtonClick = useCallback(async (e: any) => {
        setShowPopup(true)
    }, []);

    //데이터 전달 이벤트
    const handlePopupSelect = (data: Record<string, any>) => {
        if (props.onSelect) {
            props.onSelect(data);
        }

        setShowPopup(false);
    }

    return (
        <div style={{ display: 'flex', gap: '5px', }}>
            <TextBox
                width={widthCd ?? 120}
                value={value1}
                onValueChanged={onValueChanged1}
                readOnly={true}
                isValid={isValid == false ? false : true}

                {...rest}
            />

            <TextBox
                width={widthNm ?? 250}
                value={value2}
                onValueChanged={onValueChanged2}
                readOnly={true}
            />

            <Button
                icon="search"
                type="normal"
                onClick={handleButtonClick}
                disabled={readOnly}
            />

            {/* 유형코드 팝업 */}
            {showPopup && (
                <SXPopup
                    title={glossary('POPUP_TYPE')}
                    width={500}
                    height={530}
                    visible={showPopup}
                    onHiding={() => setShowPopup(false)}
                >
                    <PopupType
                        dataSource={dataList1}
                        onSelect={handlePopupSelect}
                    />
                </SXPopup>
            )}
        </div>
    );
}

export default SXSearchBox;

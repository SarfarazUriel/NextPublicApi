//**********************************
// Page        : 용어정보
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXHtmlEditor, SXCheckBox, SXSelectBox, SXDateBox, SXButton } from '@/components';

//Utils 
import { fn_stringNow, fn_stringNowAddDay, postApi, showToast } from '@/utils';

//Hooks
import { useDataInfo } from '@/hooks';

//Types
import { DetailProps } from '@/types';
import DetailFooterArea from '@/app/Common/Detail/DetailFooterArea';
import SXFileUploader from '@/components/FileUploader/SXFileUploader';
import { confirm } from "devextreme/ui/dialog";

export default function Detail(props: DetailProps) {
    const { selectData, conditionData, typeInfo, menuInfo, onClose, onAction, children } = props;

    //에디터 Ref
    const editorRef1 = useRef(null);
    const boxRef = useRef<HTMLDivElement>(null);

    //Form Code & Path  
    const menu_id = 'ZM7120';
    const api_path = (view: string) => `/api/${menu_id}_${view}`;
    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    //숨김버튼
    const hideButton = ['BTN_SEARCH', 'BTN_DOWNLOAD', 'BTN_NEW'];

    const [height, setHeight] = useState("460px");


    //데이터 초기값
    const initData = {
        READONLY: false,
        POST_TYPE: "NOTICE",
        POSTID: 0,
        UPR_POSTID: 0,
        POST_DATE: null,
        POST_BEG_DATE: null,
        POST_END_DATE: null,
        POST_DIV: null,
        POPUP_YN: "N",
        POPUP_BEG_DATE: null,
        POPUP_END_DATE: null,
        NOTICE_YN: "N",
        TITLE: null,
        CONTENTS: null,
        VIEW_CNT: 0,
        ATT_FILEID_LIST: null,
        USE_YN: "Y",
    };

    //데이터 State
    const [tableData1, setTableData1, handleChange] = useDataInfo(initData);

    //그리드 선택값이 있을경우 detail에 매칭처리
    useEffect(() => {
        if (selectData && Object.keys(selectData).length != 0) {
            setTableData1({
                ...initData,
                ...selectData,
                READONLY: true,
            });
        }
        else {
            setTableData1({
                ...initData,
                POST_DATE: fn_stringNow(),
                POST_BEG_DATE: fn_stringNow(),
                POST_END_DATE: fn_stringNowAddDay(7),
            });
        }
    }, [selectData]);

    //버튼 클릭 이벤트 
    const handleButtonClick = async (e: any, action: string, text?: string) => {
        const actionFunc = detailButtonAction[action];
        if (actionFunc) {
            await actionFunc(action);
        }
    };

    const detailButtonAction = {
        BTN_SAVE: async (action) => {
            try {
                //const newData = { ...tableData1, REMARKS_TEXT: getHtmlEditorText() };
                const response = await postApi(api_path('UPD01'), tableData1, menu_id, action);

                if (response.ErrorCode === 0) {
                    showToast(message(response.ErrorMsg), 'success', 3000);

                    onAction(null, "BTN_SEARCH", null);
                    onClose();
                }
                else {
                    showToast(response.ErrorMsg, 'error', 3000);
                }
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
            }
        },
        //삭제 
        BTN_DELETE: async (action) => {
            const result = await confirm(message("MSG0002"), glossary("CONFIRM_DEL"));

            if (result) {
                try {
                    const response = await postApi(api_path('DEL01'), tableData1, menu_id, action);

                    if (response.ErrorCode === 0) {
                        showToast(message(response.ErrorMsg), 'success', 3000);

                        onAction(null, "BTN_SEARCH", null);
                        onClose();
                    }
                    else {
                        showToast(response.ErrorMsg, 'error', 3000);
                    }
                }
                catch (ex) {
                    showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
                }
            } else {

            }
        },
        //닫기
        BTN_CLOSE: async (action) => {
            onAction(null, "BTN_SEARCH", null);
            onClose();
        },
        BTN_SEARCH: async (action) => { },
        BTN_NEW: async (action) => { },
        BTN_PRINT: async (action) => { },
        BTN_UPLOAD: async (action) => { },
        BTN_PROCESS: async (action) => { },
        BTN_DOWNLOAD: async (action) => { },

    }


    return (
        <div className='Detail-contents'>
            <form>
                <div className='tb_content tb100' style={{ display: "flex" }}>
                    <table style={{height:"calc(100% - 28px)"}}>
                        <colgroup>
                            <col style={{ width: "150px", minWidth: "150px" }} />
                            <col style={{ width: "calc(30% - 150px)" }} />
                            <col style={{ width: "150px", minWidth: "150px" }} />
                            <col style={{ width: "calc(30% - 150px)" }} />
                            <col style={{ width: "150px", minWidth: "150px" }} />
                            <col style={{ width: "calc(30% - 150px)" }} />
                        </colgroup>
                        <tbody>
                            <tr>
                                <td className='tit'>{glossary('TITLE')}<span>*</span></td>
                                <td colSpan={5}><SXTextBox value={tableData1.TITLE} onValueChanged={(e) => handleChange('TITLE', e.value)} isValid={tableData1.TITLE != null}/></td>
                            </tr>

                            <tr>
                                <td className='tit'>{glossary('POST_DIV')}<span>*</span></td>
                                <td><SXSelectBox value={tableData1.POST_DIV} onValueChanged={(e) => handleChange('POST_DIV', e.value)} dataSource={typeInfo["POST_DIV"]} isValid={tableData1.POST_DIV != null}/></td>
                                <td className='tit'>{glossary('NOTICE_YN')}</td>
                                <td><SXCheckBox value={tableData1.NOTICE_YN == 'Y'} onValueChanged={(e) => handleChange('NOTICE_YN', e.value ? 'Y' : 'N')} /></td>
                                <td className='tit'>{glossary('USE_YN')}</td>
                                <td><SXCheckBox value={tableData1.USE_YN == 'Y'} onValueChanged={(e) => handleChange('USE_YN', e.value ? 'Y' : 'N')} /></td>
                            </tr>

                            <tr>
                                <td className='tit'>{glossary('POST_DATE')}</td>
                                <td><SXDateBox value={tableData1.POST_DATE} onValueChanged={(e) => handleChange('POST_DATE', e.value)} /></td>
                                <td className='tit'>{glossary('POST_BEG_DATE')}</td>
                                <td><SXDateBox value={tableData1.POST_BEG_DATE} onValueChanged={(e) => handleChange('POST_BEG_DATE', e.value)} /></td>
                                <td className='tit'>{glossary('POST_END_DATE')}</td>
                                <td><SXDateBox value={tableData1.POST_END_DATE} onValueChanged={(e) => handleChange('POST_END_DATE', e.value)} /></td>
                            </tr>

                            <tr>
                                <td className='tit'>{glossary('POPUP_YN')}</td>
                                <td><SXCheckBox value={tableData1.POPUP_YN == 'Y'} onValueChanged={(e) => handleChange('POPUP_YN', e.value ? 'Y' : 'N')} /></td>
                                <td className='tit'>{glossary('POPUP_BEG_DATE')}</td>
                                <td><SXDateBox value={tableData1.POPUP_BEG_DATE} onValueChanged={(e) => handleChange('POPUP_BEG_DATE', e.value)} /></td>
                                <td className='tit'>{glossary('POPUP_END_DATE')}</td>
                                <td><SXDateBox value={tableData1.POPUP_END_DATE} onValueChanged={(e) => handleChange('POPUP_END_DATE', e.value)} /></td>
                            </tr>


                            <tr>
                                <td className='tit'>{glossary('ATT_FILEID_LIST')}</td>
                                <td colSpan={5} >{/*<SXTextBox value={tableData1.ATT_FILEID_LIST} onValueChanged={(e) => handleChange('ATT_FILEID_LIST', e.value)} />*/}
                                    <SXFileUploader
                                        isMultiple={true}
                                        fileAccept={'*'}
                                        className=""
                                        formID={menu_id}
                                        read={false}
                                        delTitle={glossary("CONFIRM_DEL")}
                                        delMessage={message("MSG0002")}
                                        value={tableData1.ATT_FILEID_LIST}
                                        onChange={(e) => handleChange('ATT_FILEID_LIST', e)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('CONTENTS')}</td>
                                <td colSpan={5} style={{ minHeight: "300px" }}>
                                    <div
                                        ref={boxRef}
                                        style={{ minHeight: "300px" }}
                                    >
                                        <SXHtmlEditor
                                            ref={editorRef1}
                                            value={tableData1.CONTENTS}
                                            onValueChanged={(e) => handleChange('CONTENTS', e.value)}

                                            height="auto"
                                            style={{ minHeight: "550px" }}

                                        />
                                    </div>
                                </td>
                            </tr>

                        </tbody>
                    </table>
                </div>
                <div style={{height:"70px"}}>
                    <DetailFooterArea menu_id={menu_id} menuInfo={menuInfo} hideButton={hideButton} onAction={handleButtonClick} >
                        {/*<SXButton buttonText={glossary('BTN_FULL')} buttonKey='BTN_FULL' onButtonAction={handleButtonClick} />*/}
                    </DetailFooterArea>
                </div>
            </form>            
        </div>
    );
}


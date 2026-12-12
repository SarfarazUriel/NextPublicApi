//**********************************
// Page        : 용어정보
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXHtmlEditor, SXSelectBox, SXDateBox, SXButton } from '@/components';

//Utils 
import { fn_stringNow, fn_stringNowAddDay, postApi, showToast } from '@/utils';

//Hooks
import { useDataInfo } from '@/hooks';

//Types
import { DetailProps } from '@/types';
import DetailFooterArea from '@/app/Common/Detail/DetailFooterArea';
import SXFileUploader from '@/components/FileUploader/SXFileUploader';

export default function Detail(props: DetailProps) {
    const { selectData, conditionData, typeInfo, menuInfo, onClose, onAction, children } = props;

    //에디터 Ref
    const editorRef1 = useRef(null);
    const boxRef = useRef<HTMLDivElement>(null);

    const [height, setHeight] = useState("560px");

    //Form Code & Path  
    const menu_id = 'ZM7110';
    const api_path = (view: string) => `/api/${menu_id}_${view}`;
    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    //숨김버튼
    const hideButton = ['BTN_SEARCH', 'BTN_DOWNLOAD', 'BTN_NEW'];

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
        POPUP_YN: 'N',
        POPUP_BEG_DATE: null,
        POPUP_END_DATE: null,
        NOTICE_YN: null,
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

            UpViewCount(selectData)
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

    async function UpViewCount(data: any) {
        try {
            //const newData = { ...tableData1, REMARKS_TEXT: getHtmlEditorText() };
            const response = await postApi(api_path('UPD01'), data, menu_id, "BTN_SEARCH");

            if (response.ErrorCode === 0) {
                //showToast(message(response.ErrorMsg), 'success', 3000);
            }
            else {
                showToast(response.ErrorMsg, 'error', 3000);
            }
        }
        catch (ex) {
            showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
        }
    }

    //버튼 클릭 이벤트 
    const handleButtonClick = async (e: any, action: string, text?: string) => {
        const actionFunc = detailButtonAction[action];
        if (actionFunc) {
            await actionFunc(action);
        }
    };

    const detailButtonAction = {
        BTN_SAVE: async (action) => {

        },
        //삭제 
        BTN_DELETE: async (action) => {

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

        // Html Editor 최대화
        BTN_FULL: async (action) => {
            try {
                if (boxRef.current) {
                    if (boxRef.current.requestFullscreen) {

                        setHeight("100vh");
                        boxRef.current.requestFullscreen();

                        boxRef.current.focus();
                        //focus();
                    } else if ((boxRef.current as any).webkitRequestFullscreen) {
                        (boxRef.current as any).webkitRequestFullscreen(); // Safari
                    } else if ((boxRef.current as any).msRequestFullscreen) {
                        (boxRef.current as any).msRequestFullscreen(); // IE11
                    }
                }
                else {
                    setHeight("560px");
                }
            }
            catch (ex) {
                showToast(message('ERROR') + `: ${ex}`, 'error', 3000);
            }
        },
    }

    // 풀스크린 상태 변경 감지
    useEffect(() => {
        const handleFullscreenChange = () => {
            if (!document.fullscreenElement) {
                console.log('🔙 풀스크린이 종료되었습니다.');
                setHeight("560px");
                // 종료 시 실행할 코드 여기에 작성
            } else {
                console.log('🖥️ 풀스크린이 시작되었습니다.');
            }
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);
        document.addEventListener('webkitfullscreenchange', handleFullscreenChange); // Safari
        document.addEventListener('msfullscreenchange', handleFullscreenChange); // IE/Edge

        return () => {
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
            document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
            document.removeEventListener('msfullscreenchange', handleFullscreenChange);
        };
    }, []);

    return (
        <div className='Detail-contents'>
            <form>
                <div className='tb_content tb100' style={{ display: "flex" }}>
                    <table>
                        <colgroup>
                            <col style={{ width: "150px", minWidth: "150px" }} />
                            <col style={{ width: "calc(30% - 150px)" }} />
                            <col style={{ width: "150px", minWidth: "150px" }} />
                            <col style={{ width: "calc(30% - 150px)" }} />
                            
                            {/*
                            <col style={{ width: "20%" }} />
                            <col style={{ width: "30%" }} />
                            <col style={{ width: "20%" }} />
                            <col style={{ width: "30%" }} />
                            */}
                        </colgroup>
                        <tbody>
                            <tr>
                                <td className='tit'>{glossary('TITLE')}<span>*</span></td>
                                <td colSpan={3}><SXTextBox value={tableData1.TITLE} onValueChanged={(e) => handleChange('TITLE', e.value)} readOnly={true} /></td>
                            </tr>

                            <tr>
                                <td className='tit'>{glossary('POST_DIV')}<span>*</span></td>
                                <td><SXSelectBox value={tableData1.POST_DIV} onValueChanged={(e) => handleChange('POST_DIV', e.value)} dataSource={typeInfo["POST_DIV"]} readOnly={true} /></td>
                                <td className='tit'>{glossary('POST_DATE')}</td>
                                <td><SXDateBox value={tableData1.POST_DATE} onValueChanged={(e) => handleChange('POST_DATE', e.value)} readOnly={true} /></td>
                            </tr>

                            <tr>
                                <td className='tit'>{glossary('POST_BEG_DATE')}</td>
                                <td><SXDateBox value={tableData1.POST_BEG_DATE} onValueChanged={(e) => handleChange('POST_BEG_DATE', e.value)} readOnly={true} /></td>
                                <td className='tit'>{glossary('POST_END_DATE')}</td>
                                <td><SXDateBox value={tableData1.POST_END_DATE} onValueChanged={(e) => handleChange('POST_END_DATE', e.value)} readOnly={true} /></td>
                            </tr>

                            <tr>
                                <td className='tit'>{glossary('ATT_FILEID_LIST')}</td>
                                <td colSpan={3} >{/*<SXTextBox value={tableData1.ATT_FILEID_LIST} onValueChanged={(e) => handleChange('ATT_FILEID_LIST', e.value)} />*/}
                                    <SXFileUploader
                                        isMultiple={true}
                                        fileAccept={'*'}
                                        className=""
                                        formID={menu_id}
                                        read={true}
                                        delTitle={glossary("CONFIRM_DEL")}
                                        delMessage={message("MSG0002")}
                                        value={tableData1.ATT_FILEID_LIST}
                                        onChange={(e) => handleChange('ATT_FILEID_LIST', e)}
                                    />
                                </td>
                            </tr>
                            <tr>
                                <td className='tit'>{glossary('CONTENTS')}</td>
                                <td colSpan={3}>
                                    <div
                                        ref={boxRef}
                                        style={{ minHeight: "300px" }}
                                    >
                                        <SXHtmlEditor
                                            ref={editorRef1}
                                            value={tableData1.CONTENTS}
                                            read={"N"}
                                            onValueChanged={(e) => handleChange('CONTENTS', e.value)}

                                            height="auto"
                                            style={{ minHeight: "600px" }}                                         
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
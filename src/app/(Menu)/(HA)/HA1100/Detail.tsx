//**********************************
// Page        : 인사정보 등록
// Creator     : Kwon Ga ryeong
//**********************************
'use client';

//React & Next.js
import React, { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { SXTextBox, SXCheckBox, SXSelectBox, SXTextArea, SXNumberBox, SXFileUploader, SXDateBox, SXImageViewer, SXSearchBox } from '@/components';
import DetailFooterArea from '@/app/Common/Detail/DetailFooterArea';

//Utils 
import { postApi, showToast } from '@/utils';

//Hooks
import { useDataInfo } from '@/hooks';

//Types
import { DetailProps } from '@/types';

//Zustand store
import { useAuthStore } from '@/store/authStore';

export default function Detail(props: DetailProps) {
    const { selectData, conditionData, menuInfo, menuExInfo, typeInfo, onClose, onAction, children } = props;

    //Form Code & Path  
    const menu_id = menuInfo[0]?.MENUID;
    const api_path = (view: string) => `/api/${menu_id}_${view}`;
    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    //숨김버튼
    const hideButton = ['BTN_SEARCH', 'BTN_DOWNLOAD', 'BTN_NEW'];

    //데이터 초기값
    const initData = {
        READONLY: false,
        CORCD: useAuthStore.getState()?.userInfo?.[0]?.CORCD,
        EMP_NO: null,
        EMP_NO_CD: null,
        EMP_NM: null,
        EMP_NM_ENG: null,
        EMP_NM_CHINA: null,
        SEX: null,
        BIRTH_DAY: null,
        BIRTH_DAY_CD: null,
        EMP_IMG: null,
        RESI_NO: null,
        MARRI_DAY: null,
        FRGNR_CD: null,
        FRGNR_NO: null,
        TEL_NO: null,
        CEL_NO: null,
        ADDR: null,
        ADDR_DTL: null,
        EMAIL: null,
        IMPDMT_CD: null,
        NATION_CD: null,
        LIVE_NATION_CD: null,
        LIVE_CD: null,
        ON_WORK_CD: 'J01',
        EMPLOYMENT_CD: null,
        LAST_SCHOOL_CD: null,
        DEPT_CD: null,
        DEPT_NM: null,
        PART_CD: null,
        ENT_DAY: new Date(),
        BIZ_PLACE_CD: useAuthStore.getState()?.userInfo?.[0]?.BIZCD,
        RTR_ANNTY_DAY: null,
        CHANGE_DAY: null,
        POSITION_CD: null,
        DUTY_CD: null,
        SERIES_CD: null,
        RESPONSI_CD: null,
        RETIRE_DAY: null,
        MID_RETIRE_DAY: null,
        RETIRE_CAUSE_CD: null,
        REMARK: null,
        EMP_FILE: null
    }

    //데이터 State
    const [tableData1, setTableData1, handleChange] = useDataInfo(initData);

    //그리드 선택값이 있을경우 detail에 매칭처리
    useEffect(() => {
        if (selectData && Object.keys(selectData).length !== 0) {
            setTableData1({
                ...initData,
                ...selectData,
                READONLY: true,
            });
        }
        else {
            setTableData1({
                ...initData
            });
        }
    }, [selectData]);

    //#region 버튼 이벤트
    const handleButtonClick = async (e: any, action: string, text?: string) => {
        const actionFunc = detailButtonAction[action];
        if (actionFunc) {
            await actionFunc(action);
        }
    };

    const detailButtonAction = {
        //저장
        BTN_SAVE: async (action) => {
            try {
                if (menuInfo[0]?.PERM_SAVE_YN === 'N') return;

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
        BTN_DELETE: async (action) => {
            try {
                if (menuInfo[0]?.PERM_DEL_YN === 'N') return;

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
        },
        //닫기
        BTN_CLOSE: async (action) => {
            onClose();
        },
        BTN_SEARCH: async (action) => { },
        BTN_NEW: async (action) => { },
        BTN_PRINT: async (action) => { },
        BTN_UPLOAD: async (action) => { },
        BTN_PROCESS: async (action) => { },
        BTN_DOWNLOAD: async (action) => { },
    };
    //#endregion

    const jsonFilter_BIZCD = useMemo(() => {
        return [{ BIZCD: tableData1.BIZ_PLACE_CD }];
    }, [tableData1.BIZ_PLACE_CD]);

    return (
        <div className='Detail-contents'>
            <form>
                <div className='tb_content tb100' style={{ display: "flex" }}>
                    <div className='left'>
                        <table>
                            <colgroup>
                                <col style={{ width: "20%" }} />
                                <col style={{ width: "30%" }} />
                                <col style={{ width: "20%" }} />
                                <col style={{ width: "30%" }} />
                            </colgroup>
                            <tbody>
                                <tr>
                                    <td className='tit key'>{glossary('CORCD')}<span>*</span></td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.CORCD}
                                            onValueChanged={(e) => handleChange('CORCD', e.value)}
                                            dataSource={typeInfo["CORCD"]}
                                            readOnly={tableData1.READONLY}
                                            clear={"N"}
                                        />
                                    </td>
                                    <td colSpan={2} rowSpan={5}>
                                        <SXImageViewer
                                            value={tableData1.EMP_IMG}
                                            onChange={(e) => handleChange('EMP_IMG', e)}

                                            menuId={menuInfo?.[0]?.MENUID}
                                            read={false}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit key'>{glossary('BIZ_PLACE_CD')}<span>*</span></td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.BIZ_PLACE_CD}
                                            onValueChanged={(e) => handleChange('BIZ_PLACE_CD', e.value)}
                                            dataSource={typeInfo["BIZCD"]}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit key'>{glossary('EMP_NO_CD')}<span>*</span></td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.EMP_NO_CD}
                                            onValueChanged={(e) => handleChange('EMP_NO_CD', e.value)}
                                            dataSource={typeInfo["EMP_NO_CD"]}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit key'>{glossary('EMP_NO')}<span>*</span></td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.EMP_NO}
                                            onValueChanged={(e) => handleChange('EMP_NO', e.value)}
                                            readOnly={tableData1.READONLY}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit key'>{glossary('EMP_NM')}<span>*</span></td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.EMP_NM}
                                            onValueChanged={(e) => handleChange('EMP_NM', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('EMP_NM_ENG')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.EMP_NM_ENG}
                                            onValueChanged={(e) => handleChange('EMP_NM_ENG', e.value)}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('EMP_NM_CHINA')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.EMP_NM_CHINA}
                                            onValueChanged={(e) => handleChange('EMP_NM_CHINA', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('SEX')}</td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.SEX}
                                            onValueChanged={(e) => handleChange('SEX', e.value)}
                                            dataSource={typeInfo["SEX"]}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('RESI_NO')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.RESI_NO}
                                            onValueChanged={(e) => handleChange('RESI_NO', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('BIRTH_DAY')}</td>
                                    <td colSpan={2} >
                                        <SXDateBox
                                            value={tableData1.BIRTH_DAY}
                                            onValueChanged={(e) => handleChange('BIRTH_DAY', e.value)}
                                        />
                                    </td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.BIRTH_DAY_CD}
                                            onValueChanged={(e) => handleChange('BIRTH_DAY_CD', e.value)}
                                            dataSource={typeInfo["BIRTH_DAY_CD"]}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('TEL_NO')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.TEL_NO}
                                            onValueChanged={(e) => handleChange('TEL_NO', e.value)}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('CEL_NO')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.CEL_NO}
                                            onValueChanged={(e) => handleChange('CEL_NO', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('ADDR')}</td>
                                    <td colSpan={3}>
                                        <SXTextBox
                                            value={tableData1.ADDR}
                                            onValueChanged={(e) => handleChange('ADDR', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('ADDR_DTL')}</td>
                                    <td colSpan={3}>
                                        <SXTextBox
                                            value={tableData1.ADDR_DTL}
                                            onValueChanged={(e) => handleChange('ADDR_DTL', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('EMAIL')}</td>
                                    <td colSpan={3}>
                                        <SXTextBox
                                            value={tableData1.EMAIL}
                                            onValueChanged={(e) => handleChange('EMAIL', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('MARRI_DAY')}</td>
                                    <td>
                                        <SXDateBox
                                            value={tableData1.MARRI_DAY}
                                            onValueChanged={(e) => handleChange('MARRI_DAY', e.value)}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('IMPDMT_CD')}</td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.IMPDMT_CD}
                                            onValueChanged={(e) => handleChange('IMPDMT_CD', e.value)}
                                            dataSource={typeInfo["IMPDMT_CD"]}
                                        />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className='right'>
                        <table>
                            <colgroup>
                                <col style={{ width: "20%" }} />
                                <col style={{ width: "30%" }} />
                                <col style={{ width: "20%" }} />
                                <col style={{ width: "30%" }} />
                            </colgroup>
                            <tbody>
                                <tr>
                                    <td className='tit'>{glossary('NATION_CD')}</td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.NATION_CD}
                                            onValueChanged={(e) => handleChange('NATION_CD', e.value)}
                                            dataSource={typeInfo["NATIONCD"]}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('LIVE_NATION_CD')}</td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.LIVE_NATION_CD}
                                            onValueChanged={(e) => handleChange('LIVE_NATION_CD', e.value)}
                                            dataSource={typeInfo["NATIONCD"]}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('FRGNR_CD')}</td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.FRGNR_CD}
                                            onValueChanged={(e) => handleChange('FRGNR_CD', e.value)}
                                            dataSource={typeInfo["FRGNR_CD"]}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('FRGNR_NO')}</td>
                                    <td>
                                        <SXTextBox
                                            value={tableData1.FRGNR_NO}
                                            onValueChanged={(e) => handleChange('FRGNR_NO', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('LIVE_CD')}</td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.LIVE_CD}
                                            onValueChanged={(e) => handleChange('LIVE_CD', e.value)}
                                            dataSource={typeInfo["LIVE_CD"]}
                                        />
                                    </td>
                                    <td className='tit key'>{glossary('ON_WORK_CD')}<span>*</span></td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.ON_WORK_CD}
                                            onValueChanged={(e) => handleChange('ON_WORK_CD', e.value)}
                                            dataSource={typeInfo["ON_WORK_CD"]}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('EMPLOYMENT_CD')}</td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.EMPLOYMENT_CD}
                                            onValueChanged={(e) => handleChange('EMPLOYMENT_CD', e.value)}
                                            dataSource={typeInfo["EMPLOYMENT_CD"]}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('LAST_SCHOOL_CD')}</td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.LAST_SCHOOL_CD}
                                            onValueChanged={(e) => handleChange('LAST_SCHOOL_CD', e.value)}
                                            dataSource={typeInfo["LAST_SCHOOL_CD"]}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('DEPT_CD')}</td>
                                    <td colSpan={3}>
                                        <SXSearchBox
                                            typeValue={'DEPTCD'}
                                            value1={tableData1.DEPT_CD}
                                            value2={tableData1.DEPT_NM}
                                            onValueChanged1={(e) => handleChange('DEPT_CD', e.value)}
                                            onValueChanged2={(e) => handleChange('DEPT_NM', e.value)}
                                            onSelect={(data) => {
                                                handleChange('DEPT_CD', data.TYPECD);
                                                handleChange('DEPT_NM', data.TYPENM);
                                            }}
                                            jsonfilter={jsonFilter_BIZCD}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('PART_CD')}</td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.PART_CD}
                                            onValueChanged={(e) => handleChange('PART_CD', e.value)}
                                            dataSource={typeInfo["PART_CD"]}
                                        />
                                    </td>
                                    <td className='tit key'>{glossary('ENT_DAY')}<span>*</span></td>
                                    <td>
                                        <SXDateBox
                                            value={tableData1.ENT_DAY}
                                            onValueChanged={(e) => handleChange('ENT_DAY', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('RTR_ANNTY_DAY')}</td>
                                    <td>
                                        <SXDateBox
                                            value={tableData1.RTR_ANNTY_DAY}
                                            onValueChanged={(e) => handleChange('RTR_ANNTY_DAY', e.value)}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('CHANGE_DAY')}</td>
                                    <td>
                                        <SXDateBox
                                            value={tableData1.CHANGE_DAY}
                                            onValueChanged={(e) => handleChange('CHANGE_DAY', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('POSITION_CD')}</td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.POSITION_CD}
                                            onValueChanged={(e) => handleChange('POSITION_CD', e.value)}
                                            dataSource={typeInfo["POSITION_CD"]}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('DUTY_CD')}</td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.DUTY_CD}
                                            onValueChanged={(e) => handleChange('DUTY_CD', e.value)}
                                            dataSource={typeInfo["DUTY_CD"]}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('SERIES_CD')}</td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.SERIES_CD}
                                            onValueChanged={(e) => handleChange('SERIES_CD', e.value)}
                                            dataSource={typeInfo["SERIES_CD"]}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('RESPONSI_CD')}</td>
                                    <td>
                                        <SXSelectBox
                                            value={tableData1.RESPONSI_CD}
                                            onValueChanged={(e) => handleChange('RESPONSI_CD', e.value)}
                                            dataSource={typeInfo["RESPONSI_CD"]}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('RETIRE_DAY')}</td>
                                    <td>
                                        <SXDateBox
                                            value={tableData1.RETIRE_DAY}
                                            onValueChanged={(e) => handleChange('RETIRE_DAY', e.value)}
                                        />
                                    </td>
                                    <td className='tit'>{glossary('MID_RETIRE_DAY')}</td>
                                    <td>
                                        <SXDateBox
                                            value={tableData1.MID_RETIRE_DAY}
                                            onValueChanged={(e) => handleChange('MID_RETIRE_DAY', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('RETIRE_CAUSE_CD')}</td>
                                    <td colSpan={3}>
                                        <SXSelectBox
                                            value={tableData1.RETIRE_CAUSE_CD}
                                            onValueChanged={(e) => handleChange('RETIRE_CAUSE_CD', e.value)}
                                            dataSource={typeInfo["RETIRE_CAUSE_CD"]}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('REMARK')}</td>
                                    <td colSpan={3}>
                                        <SXTextArea
                                            value={tableData1.REMARK}
                                            onValueChanged={(e) => handleChange('REMARK', e.value)}
                                        />
                                    </td>
                                </tr>
                                <tr>
                                    <td className='tit'>{glossary('EMP_FILE')}</td>
                                    <td colSpan={3}>
                                        <SXFileUploader
                                            isMultiple={true}
                                            fileAccept={'*'}
                                            className=""
                                            formID={menu_id}
                                            read={false}
                                            delTitle={glossary("CONFIRM_DEL")}
                                            delMessage={message("MSG0002")}
                                            value={tableData1.EMP_FILE}
                                            onChange={(e) => handleChange('EMP_FILE', e)}
                                        />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </form>

            <DetailFooterArea
                menu_id={menu_id}
                menuInfo={menuInfo}
                hideButton={hideButton}
                onAction={handleButtonClick}
            />
        </div>
    );
}

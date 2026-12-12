//**********************************
// Page        : 메인화면 - 최근 로그인 정보
// Creator     : LIM
//**********************************

//React & Next.js
import { useEffect, useState } from "react";

//Utils 
import { postApi, showToast } from "@/utils";

//Hooks
import { useFormInfo } from "@/hooks";

export default function HOME_LOGIN_LOG() {

    //공통코드 
    const type_list = ['CORCD', 'BIZCD', 'LINE_DIV', 'LANG_CD'];

    //Form Code & Path  
    const { loading, menuInfo, menuExInfo, gridInfo, columnInfo, columnJson, typeInfo, glossary, message } = useFormInfo("ZM7110", type_list);

    //그리드 State & ref
    const [dataList1, setDataList1] = useState<any[]>([]);

    //Mount
    useEffect(() => {
        SetBoard();
    }, []);

    //조회 
    const SetBoard = async () => {
        try {
            const response = await postApi("/api/ZMSERVICE_HEOME_LOGIN_INFO01", {}, "HOME", "SELECT");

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
    };

    return (
        <div className="section contents7">
            <div className="main_tit">
                <span>{glossary('HOME_LOGIN_LOG')}</span>
            </div>

            <div className="login-info">
                <div style={{ width: "42%" }}>{glossary('HOME_LOG_DATE')}</div>
                <div style={{ width: "38%" }} >{glossary('HOME_LOG_IP')}</div>
                <div style={{ width: "20%" }}>{glossary('HOME_LOG_USER_NM')}</div>
            </div>

            <div style={{ overflowY: "auto", height: "320px" }}>
                {dataList1.map((col: any, index) => {
                    return (
                        <div className="login-info__item" key={index}>
                            <div className="login-info__date">{col.CRT_DATE}</div>
                            <div className="login-info__ip">{col.LOG_IPADDR}</div>
                            <div className="login-info__user">{col.USERNM}</div>
                        </div>
                    )
                })}
            </div>
        </div>
    );
};
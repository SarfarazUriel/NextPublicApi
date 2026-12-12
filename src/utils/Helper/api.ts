//**********************************
// Page        : Fetch 공통모듈
// Creator     : Choi Sung il
//**********************************

import i18n from "./i18n";

//Zustand store
import { useAuthStore } from '@/store/authStore';
import { useMenuStore, MenuStatus } from '@/store/menuStore';

/**
 * postApi 함수는 주어진 URL로 POST 요청을 보내고, 공통 파라미터를 포함한 본문을 전송합니다.
 * 이 함수는 API 호출을 통해 데이터를 전송하고, 응답을 JSON 형식으로 반환합니다.
 **/
export async function postApi(url: string, body?: Record<string, any>, menuid?: string, action?: string) {
    try {
        const commonParams = {
            P_SYSCD: process.env.NEXT_PUBLIC_API_SYSTEM_CODE,
            P_MENUID: menuid ?? "",
            P_ACTION: action ?? "",
            P_LANGCD: i18n.language,
            P_USERID: useAuthStore.getState()?.userInfo?.[0]?.USERID ?? "",
            P_CORCD: useAuthStore.getState()?.userInfo?.[0]?.CORCD ?? "",
            P_BIZCD: useAuthStore.getState()?.userInfo?.[0]?.BIZCD ?? "",
        };

        const transformedBody: Record<string, any> = {};
        if (body) {
            for (const [key, value] of Object.entries(body)) {
                const newKey = key.startsWith("A_") ? key : `A_${key}`;

                let newValue = value;
                if (newValue === "" || newValue === undefined || newValue === null) {
                    newValue = null;
                }

                transformedBody[newKey] = newValue;
            }
        }

        const finalBody = {
            ...commonParams,
            ...transformedBody,
        };

        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(finalBody),
            credentials: "include",
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        if (data.ErrorCode === 401) {
            // 상태 변경
            useAuthStore.getState().setIsAuthenticated(false);
            useMenuStore.getState().setMenuStatus(MenuStatus.Opened);
        }

        return data;
    } catch (error) {
        console.error("API fetch error:", error);
        throw error;
    }
}

/**
 * postFormDataApi 함수는 파일정보를 formdata에 넣은 후 주어진 URL로 POST 요청을 전송합니다.
 * 이 함수는 API 호출을 통해 데이터를 전송하고, 응답을 JSON 형식으로 반환합니다.
 **/
export async function postFormDataApi(url: string, body?: Record<string, any>, formData?: FormData, menuid?: string, action?: string) {
    try {
        const commonParams = {
            P_SYSCD: process.env.NEXT_PUBLIC_API_SYSTEM_CODE,
            P_MENUID: menuid ?? "",
            P_ACTION: action ?? "",
            P_LANGCD: i18n.language,
            P_USERID: useAuthStore.getState()?.userInfo?.[0]?.USERID ?? "",
            P_CORCD: useAuthStore.getState()?.userInfo?.[0]?.CORCD ?? "",
            P_BIZCD: useAuthStore.getState()?.userInfo?.[0]?.BIZCD ?? "",
        };

        const transformedBody: Record<string, any> = {};
        if (body) {
            for (const [key, value] of Object.entries(body)) {
                const newKey = key.startsWith("A_") ? key : `A_${key}`;

                let newValue = value;
                if (newValue === "" || newValue === undefined || newValue === null) {
                    newValue = null;
                }

                transformedBody[newKey] = newValue;
            }
        }

        const finalBody = {
            ...commonParams,
            ...transformedBody,
        };

        //Form Data params에 넣어서 전송-> Spring Boot Controller에서 params가 @RequestBody가 아닌 @RequestParam로 선언해야 함 => @RequestParam Map<String, Object> params,
        formData.append('params', JSON.stringify(finalBody));

        const response = await fetch(url, {
            method: "POST",
            body: formData,
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        return data;
    } catch (error) {
        console.error("API fetch error:", error);
        throw error;
    }
}

/**
 * postApiBufferResult는 리포트 정보를 받아오기 위한 목적으로 만들어졌습니다.
 * 이 함수는 파일정보를 arraybuffer로  전달 받습니다. 
 **/
export async function postApiBufferResult(url: string, body?: Record<string, any>, menuid?: string, action?: string) {
    try {
        const commonParams = {
            P_SYSCD: process.env.NEXT_PUBLIC_API_SYSTEM_CODE,
            P_MENUID: menuid ?? "",
            P_ACTION: action ?? "",
            P_LANGCD: i18n.language,
            P_USERID: useAuthStore.getState()?.userInfo?.[0]?.USERID ?? "",
            P_CORCD: useAuthStore.getState()?.userInfo?.[0]?.CORCD ?? "",
            P_BIZCD: useAuthStore.getState()?.userInfo?.[0]?.BIZCD ?? "",
        };

        const transformedBody: Record<string, any> = {};
        if (body) {
            for (const [key, value] of Object.entries(body)) {
                const newKey = key.startsWith("A_") ? key : `A_${key}`;

                let newValue = value;
                if (newValue === "" || newValue === undefined || newValue === null) {
                    newValue = null;
                }

                transformedBody[newKey] = newValue;
            }
        }

        const finalBody = {
            ...commonParams,
            ...transformedBody,
        };

        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(finalBody),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        return response.arrayBuffer();
    } catch (error) {
        console.error("API fetch error:", error);
        throw error;
    }
}

/**
 * postApiGetReader는 챗봇 스트리밍 정보를 받아오기 위한 목적으로 만들어졌습니다.
 * 이 함수는 response를 원형 형태로 전달 받습니다.
 **/
export async function postApiGetReader(url: string, body?: Record<string, any>, menuid?: string, action?: string) {
    try {
        const commonParams = {
            P_SYSCD: process.env.NEXT_PUBLIC_API_SYSTEM_CODE,
            P_MENUID: menuid ?? "",
            P_ACTION: action ?? "",
            P_LANGCD: i18n.language,
            P_USERID: useAuthStore.getState()?.userInfo?.[0]?.USERID ?? "",
            P_CORCD: useAuthStore.getState()?.userInfo?.[0]?.CORCD ?? "",
            P_BIZCD: useAuthStore.getState()?.userInfo?.[0]?.BIZCD ?? "",
        };

        const transformedBody: Record<string, any> = {};
        if (body) {
            for (const [key, value] of Object.entries(body)) {
                const newKey = key.startsWith("A_") ? key : `A_${key}`;

                let newValue = value;
                if (newValue === "" || newValue === undefined || newValue === null) {
                    newValue = null;
                }

                transformedBody[newKey] = newValue;
            }
        }

        const finalBody = {
            ...commonParams,
            ...transformedBody,
        };

        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(finalBody),
            credentials: "include",
        });

        const contentType = response.headers.get("content-type");
        if (!contentType || !contentType.includes("text/event-stream")) {
            console.error('Stream error!');
            return;
        }

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response;

        return data;
    } catch (error) {
        console.error("API fetch error:", error);
        throw error;
    }
}
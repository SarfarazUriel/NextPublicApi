//**********************************
// Page        : 날짜 변환 
// Creator     : Choi Sung il
//**********************************

import dayjs from 'dayjs'

/**
 * 날짜 형식 변환 함수
 * @param value - 변환할 날짜 문자열
 * @param format_value - 변환할 형식 문자열
 * @returns 변환된 날짜 문자열
 *
 * 사용 예시:
 * fn_dateFormat('2023-10-01', 'YYYY-MM-DD') -> '2023-10-01'
 **/
export function fn_dateFormat(value: string, format_value: string) {
    if (!value || !format_value)
        return '';

    const inputformat = format_value.replace(/[-:\/\s]/g, '');
    const expectedLength = inputformat.replace(/[^A-Z]/gi, '').length;

    if (value.length > expectedLength) {
        value = value.substring(0, expectedLength);
    }

    return dayjs(value, inputformat).format(format_value);
}

/**
 * String -> Date
 * @param value
 * @param format_value
 * @returns
 */
export function fn_stringToDate(value: string, format_value: string): Date {
    return dayjs(value, format_value).toDate();
}

/**
 * Date -> String
 * @param value 
 * @param format_value 
 * @returns 
 */
export function fn_dateToString(value: Date, format_value: string): string {
    if (!value || !format_value)
        return '';

    return dayjs(value).format(format_value);
}

/**
 * 현재 날짜를 YYYYMMDD 형식의 문자열로 반환
 * @returns {string} 현재 날짜
 */
export function fn_stringNow() {
    return dayjs().format('YYYY-MM-DD');
}

export function fn_stringNowAddDay(addDay: number) {
    return dayjs().add(addDay, 'day').format('YYYY-MM-DD');
}

export function fn_stringFirstMonthDay(date: Date) {
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
    return formatDateToYYYYMMDD(firstDay);
}

export function fn_stringLastMonthDay(date: Date) {
    const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    return formatDateToYYYYMMDD(lastDay);
}

export function fn_stringFirstWeekDay(date: Date) {
    //일요일 시작
    //const day = date.getDay(); // 0 (일) ~ 6 (토)
    //const diff = date.getDate() - day;

    //토요일시작
    const day = date.getDay(); // 0 (일) ~ 6 (토)
    const diff = date.getDate() - ((day + 6) % 7); // 일요일일 경우 6 빼기
    return formatDateToYYYYMMDD(new Date(date.setDate(diff)));
}

export function fn_stringLastWeekDay(date: Date) {
    //일요일 시작
    //const day = date.getDay(); // 0 (일) ~ 6 (토)
    //const diff = 6 - day;

    //토요일시작
    const day = date.getDay(); // 0 (일) ~ 6 (토)
    const diff = (7 - day) % 7;
    return formatDateToYYYYMMDD(new Date(date.setDate(date.getDate() + diff)));
}

const formatDateToYYYYMMDD = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // 월은 0부터 시작
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

/**
 * 현재 날짜를 Date로 반환
 * @returns {Date} 현재 날짜
 */
export function fn_dateNow() {
    return dayjs().toDate();
}

export function fn_dateNowAddDay(addDay: number) {
    return dayjs().add(addDay, 'day').toDate();
}

// ========================================
// 시간 변환 함수 (출퇴근 관리용)
// ========================================

/**
 * Date 객체를 DB 저장용 시간 형식(HHmmss)으로 변환
 * @param value - Date 객체 또는 날짜 문자열
 * @returns 'HHmmss' 형식의 문자열 (예: '090000') 또는 null
 * 
 * 사용 예시:
 * fn_timeToDBFormat(new Date('2025-12-30T09:30:45')) -> '093045'
 */
export function fn_timeToDBFormat(value: Date | string | null): string | null {
    if (!value) return null;

    try {
        const date = value instanceof Date ? value : new Date(value);

        if (isNaN(date.getTime())) return null;

        return dayjs(date).format('HHmmss');
    } catch (error) {
        console.error('fn_timeToDBFormat error:', error);
        return null;
    }
}

/**
 * DB 시간 형식(HHmmss)을 Date 객체로 변환
 * @param value - 'HHmmss' 형식의 문자열 (예: '090000')
 * @returns Date 객체 또는 null
 * 
 * 사용 예시:
 * fn_timeFromDBFormat('093045') -> Date object with time 09:30:45
 */
export function fn_timeFromDBFormat(value: string | null): Date | null {
    if (!value || value.length !== 6) return null;

    try {
        const hours = value.substring(0, 2);
        const minutes = value.substring(2, 4);
        const seconds = value.substring(4, 6);

        const h = parseInt(hours);
        const m = parseInt(minutes);
        const s = parseInt(seconds);

        if (h < 0 || h > 23 || m < 0 || m > 59 || s < 0 || s > 59) {
            return null;
        }

        // ✅ 오늘 날짜 기준으로 시간 설정
        const date = new Date();
        date.setHours(h);
        date.setMinutes(m);
        date.setSeconds(s);
        date.setMilliseconds(0);

        return date;
    } catch (error) {
        console.error('fn_timeFromDBFormat error:', error);
        return null;
    }
}
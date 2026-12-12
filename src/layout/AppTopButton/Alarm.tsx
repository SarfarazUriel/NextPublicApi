//**********************************
// Page        : AppTopButton - Alarm
// Creator     : Choi Sung il 
//**********************************

'use client';

// React & Next.js
import React, { useState, useRef, useCallback } from 'react';

import Button from 'devextreme-react/button';
import { Popup } from 'devextreme-react/popup';

const Alarm = () => {
    const [visible, setVisible] = useState(false);
    const buttonRef = useRef(null);

    const showPopup = useCallback(() => {
        if (!visible) {
            setVisible(true);
        }
    }, [visible]);

    const hidePopup = useCallback(() => {
        if (visible) {
            setVisible(false);
        }
    }, [visible]);

    return (
        <>
            <div ref={buttonRef} style={{ display: 'inline-block' }}>
                <Button
                    type="button"
                    className="p-link layout-topbar-button"
                    onClick={showPopup}
                >
                    <img src="/image/main/topbar_ico_alarm.svg" style={{ width: '22px', height: '22px' }} alt="알람" />
                    <span>28</span>
                </Button>
            </div>

            <Popup
                width={405}
                height={475}
                visible={visible}
                dragEnabled={false}
                hideOnOutsideClick={true}
                onHiding={hidePopup}
                showCloseButton={true}
                showTitle={false}
                shading={false}
                style={{ display: 'none' }}
                position={{
                    my: 'right top',
                    at: 'right bottom',
                    of: buttonRef.current,
                    offset: '0 13',
                }}
            >
                <div className="alarm-popup">
                    <div className="popup-header">
                        <span>알림</span>
                    </div>
                    <div className='popup-contents'>
                        <div className='top_tit'>
                            <span>오늘의 알림</span>
                        </div>
                        <div className='card-contents'>
                            <div className='cd_top'>
                                <div className='cd_top_contents'>
                                    <div className='cd_img'>
                                        <img src="/image/common/tb_popup_alarm_img01.png" alt="게시판" />
                                    </div>
                                    <div className='cd_nm'>
                                        <span>게시판</span>
                                    </div>
                                    <div className='dot'></div>
                                    <div className='cd_date'>
                                        <span>50분 전</span>
                                    </div>
                                </div>
                                <div className='more'>
                                    { /* <img src="/image/common/tb_popup_more.png" alt="더보기" /> */}
                                </div>
                            </div>
                            <div className='cd_bottom'>
                                <span>홍길동 님이 게시글을 등록하였습니다 홍길동 님이 게시글을 등록하였습니다 홍길동 님이 게시글을 등록하였습니다.</span>
                            </div>
                        </div>
                        <div className='bottom_tit'>
                            <span>이전 알림</span>
                        </div>
                        <div className='card-contents'>
                            <div className='cd_top'>
                                <div className='cd_top_contents'>
                                    <div className='cd_img'>
                                        <img src="/image/common/tb_popup_alarm_img02.png" alt="공지사항" />
                                    </div>
                                    <div className='cd_nm'>
                                        <span>공지사항</span>
                                    </div>
                                    <div className='dot'></div>
                                    <div className='cd_date'>
                                        <span>어제 오전 10:03</span>
                                    </div>
                                </div>
                                <div className='more'>
                                    { /* <img src="/image/common/tb_popup_more.png" alt="더보기" /> */}
                                </div>
                            </div>
                            <div className='cd_bottom'>
                                <span>홍길동 님이 공지사항을 등록하였습니다.</span>
                            </div>
                        </div>
                        <div className='card-contents'>
                            <div className='cd_top'>
                                <div className='cd_top_contents'>
                                    <div className='cd_img'>
                                        <img src="/image/common/tb_popup_alarm_img03.png" alt="캘린더" />
                                    </div>
                                    <div className='cd_nm'>
                                        <span>캘린더</span>
                                    </div>
                                    <div className='dot'></div>
                                    <div className='cd_date'>
                                        <span>5월 26일</span>
                                    </div>
                                </div>
                                <div className='more'>
                                    { /* <img src="/image/common/tb_popup_more.png" alt="더보기" /> */}
                                </div>
                            </div>
                            <div className='cd_bottom'>
                                <span>홍길동 님이 일정을 등록하였습니다.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Popup>
        </>
    );
};

export default Alarm;

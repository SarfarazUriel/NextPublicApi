//**********************************
// Page        : 레이아웃 Topbar - Expand
// Creator     : Choi Sung il 
//**********************************

'use client';

// React & Next.js
import React, { useState } from 'react';

//DevExtreme
import { Button, type ButtonTypes } from 'devextreme-react/button';

const Expand = () => {
    const [isFullScreen, setIsFullScreen] = useState(false);

    const handleExpand = async () => {
        if (!isFullScreen) {
            document.documentElement.requestFullscreen()
                .then(() => setIsFullScreen(true))
        }
        else {
            document.exitFullscreen()
                .then(() => setIsFullScreen(false))
        }
    };

    return (
        <Button type="button" className="p-link layout-topbar-button">
            <img src="/image/main/topbar_ico_popup.svg" style={{ width: '20px', height: '24px' }} alt="팝업" onClick={handleExpand} />
        </Button>
    );
};

export default Expand;

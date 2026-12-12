//**********************************
// Page        : Custom Popup 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React, { useState } from 'react';

//DevExtreme
import Popup from 'devextreme-react/popup';
import ScrollView from 'devextreme-react/scroll-view';

//Types
import { SXPopupProps } from '@/components/Popup/SXPopup.d'

const SXPopup = (props: SXPopupProps) => {
    const { title, width, height, visible, onHiding, children, ...rest } = props;

    const [popupSize, setPopupSize] = useState({ width: width, height: height });

    const renderTitle = () => {
        return (
            <div className='detail-popup-tit'>
                {title && (
                    <div className='title-left'>
                        <p>{title}</p>
                    </div>
                )}

                <img src='image/content/detail_popup_close.png' onClick={onHiding}></img>
            </div>
        );
    }

    return (
        <Popup
            width={popupSize.width}
            height={popupSize.height}
            visible={visible}
            onHiding={onHiding}
            titleRender={renderTitle}

            showTitle={true}
            showCloseButton={true}
            hideOnOutsideClick={false}
            dragEnabled={true}
            dragOutsideBoundary={true}
            resizeEnabled={true}
            onResizeEnd={(e) => {
                setPopupSize({
                    width: e.width,
                    height: e.height
                });
            }}

            {...rest}
        >
            <ScrollView
                width='100%'
                height='100%'
                direction="both"
                showScrollbar="always"
            >
                {children}
            </ScrollView>
        </Popup>
    );
}

export default SXPopup;

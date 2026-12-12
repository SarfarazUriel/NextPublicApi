//**********************************
// Page        : Custom Map 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React, { useState, useEffect } from 'react';

//DevExtreme
import { Map } from 'devextreme-react/map';

//Utils 
import { postApi, showToast } from '@/utils';

//Types
import { SXMapProps } from '@/components/Map/SXMap.d'

const SXMap = (props: SXMapProps) => {
    const { className, ...rest } = props;

    const [apiKey, setApiKey] = useState('');

    useEffect(() => {
        getApiKey()
    }, []);

    //Google Map Api Key 가져오기 
    const getApiKey = async () => {
        try {
            const response = await postApi('/api/getGoogleMapApiKey', {});

            if (response.ErrorCode === 0) {
                setApiKey(response.outds1);
            }
            else {
                showToast(response.ErrorMsg, 'error', 3000);
            }
        }
        catch (ex) {
            showToast(ex, 'error', 3000);
        }
    };

    return (
        <Map
            className={className}

            defaultZoom={14}
            provider={"google"}
            type={"roadmap"}
            apiKey={apiKey}

            width="100%"

            {...rest}
        />
    );
}

export default SXMap;

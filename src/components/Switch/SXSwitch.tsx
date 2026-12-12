//**********************************
// Page        : Custom Switch 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//DevExtreme
import { Switch } from 'devextreme-react/switch';

//Types
import { SXSwitchProps } from '@/components/Switch/SXSwitch.d'

const SXSwitch = (props: SXSwitchProps) => {
    const { name, className, value, onValueChanged, read, ...rest } = props;

    return (
        <Switch
            name={name}
            className={className}
            value={value}
            onValueChanged={onValueChanged}
            readOnly={read == "Y" ? true : false}

            {...rest}
        />
    );
}

export default SXSwitch;

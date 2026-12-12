//**********************************
// Page        : Custom CheckBox 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//DevExtreme
import { CheckBox } from 'devextreme-react/check-box';

//Types
import { SXCheckBoxProps } from '@/components/CheckBox/SXCheckBox.d'

const SXCheckBox = (props: SXCheckBoxProps) => {
    const { name, className, value, onValueChanged, read, ...rest } = props;

    return (
        <CheckBox
            name={name}
            className={className}
            value={value}
            onValueChanged={onValueChanged}
            readOnly={read == "Y" ? true : false}

            {...rest}
        />
    );
}

export default SXCheckBox;

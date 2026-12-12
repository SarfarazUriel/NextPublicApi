//**********************************
// Page        : Custom TextBox 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//DevExtreme
import { TextBox } from 'devextreme-react/text-box';

//Types
import { SXTextBoxProps } from '@/components/TextBox/SXTextBox.d'

const SXTextBox = (props: SXTextBoxProps) => {
    const { name, className, value, onValueChanged, read, ...rest } = props;

    return (
        <TextBox
            name={name}
            className={className}
            value={value}
            onValueChanged={onValueChanged}
            readOnly={read == "Y" ? true : false}

            {...rest}
        />
    );
}

export default SXTextBox;

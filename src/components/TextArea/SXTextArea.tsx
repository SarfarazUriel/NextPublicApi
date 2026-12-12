//**********************************
// Page        : Custom TextArea 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//DevExtreme
import { TextArea } from 'devextreme-react/text-area';

//Types
import { SXTextAreaProps } from '@/components/TextArea/SXTextArea.d'

const SXTextArea = (props: SXTextAreaProps) => {
    const { name, className, height, value, onValueChanged, read, ...rest } = props;

    return (
        <TextArea
            name={name}
            className={className}
            value={value}
            onValueChanged={onValueChanged}
            readOnly={read == "Y" ? true : false}

            height={height ?? 34}

            {...rest}
        />
    );
}

export default SXTextArea;

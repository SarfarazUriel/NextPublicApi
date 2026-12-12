//**********************************
// Page        : Custom RadioGroup 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//DevExtreme
import { RadioGroup } from 'devextreme-react/radio-group';

//Types
import { SXRadioGroupProps } from '@/components/RadioGroup/SXRadioGroup.d'

const SXRadioGroup = (props: SXRadioGroupProps) => {
    const { name, className, value, onValueChanged, read, dataSource, ...rest } = props;

    return (
        <RadioGroup
            name={name}
            className={className}
            value={value}
            onValueChanged={onValueChanged}
            readOnly={read == "Y" ? true : false}

            dataSource={dataSource}
            valueExpr="TYPECD"
            displayExpr="TYPENM"
            layout="horizontal"

            {...rest}
        />
    );
}

export default SXRadioGroup;

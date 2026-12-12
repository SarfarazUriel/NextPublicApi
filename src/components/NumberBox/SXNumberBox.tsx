//**********************************
// Page        : Custom NumberBox 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//DevExtreme
import { NumberBox } from 'devextreme-react/number-box';

//Types
import { SXNumberBoxProps } from '@/components/NumberBox/SXNumberBox.d'

const SXNumberBox = (props: SXNumberBoxProps) => {
    const { name, className, value, onValueChanged, read, ...rest } = props;

    //세자리 콤마 & 소수점 자유입력
    const format = {
        type: 'custom',
        formatter: (value) => {
            if (value == null || value == undefined || isNaN(value)) return '';
            const [intPart, decimalPart] = value.toString().split('.');
            const formattedInt = Number(intPart).toLocaleString();

            return decimalPart ? `${formattedInt}.${decimalPart}` : formattedInt;
        },
        parser: (e) => {
            return parseFloat(e.replace(/,/g, ''));
        }
    };

    return (
        <NumberBox
            name={name}
            className={className}
            value={value}
            onValueChanged={onValueChanged}
            readOnly={read == "Y" ? true : false}

            format={format}

            {...rest}
        />
    );
}

export default SXNumberBox;
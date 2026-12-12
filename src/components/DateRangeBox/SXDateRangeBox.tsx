//**********************************
// Page        : Custom DateRangeBox 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//DevExtreme
import { DateRangeBox } from 'devextreme-react/date-range-box';

//Types
import { SXDateRangeBoxProps } from '@/components/DateRangeBox/SXDateRangeBox.d'

const SXDateRangeBox = (props: SXDateRangeBoxProps) => {
    const { className, value, onValueChanged, read, ...rest } = props;

    return (
        <DateRangeBox
            className={className}
            value={value}
            onValueChanged={onValueChanged}
            readOnly={read == "Y" ? true : false}

            displayFormat="yyyy-MM-dd"
            dateSerializationFormat='yyyy-MM-dd'
            useMaskBehavior={true}
            labelMode="hidden"

            {...rest}
        />
    );
}

export default SXDateRangeBox;

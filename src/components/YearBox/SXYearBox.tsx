//**********************************
// Page        : Custom YearBox 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//DevExtreme
import { DateBox } from 'devextreme-react/date-box';

//Types
import { SXYearBoxProps } from '@/components/YearBox/SXYearBox.d'

const SXYearBox = (props: SXYearBoxProps) => {
    const { name, className, value, onValueChanged, read, ...rest } = props;

    return (
        <DateBox
            name={name}
            className={className}
            value={value}
            onValueChanged={onValueChanged}
            readOnly={read == "Y" ? true : false}

            type="date"
            displayFormat="yyyy"
            dateSerializationFormat='yyyy'
            pickerType="calendar"
            useMaskBehavior={true}
            calendarOptions={{
                maxZoomLevel: "decade",
                minZoomLevel: "century",
            }}

            {...rest}
        />
    );
}

export default SXYearBox;

/*
추가기능 
    placeholder
    disabled
    valueChangeEvent
    defaultValue
    inputAttr
    elementAttr
    showClearButton
    disabledDates
    applyValueMode
*/
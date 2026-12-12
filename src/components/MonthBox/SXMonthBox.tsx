//**********************************
// Page        : Custom MonthBox 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//DevExtreme
import { DateBox } from 'devextreme-react/date-box';

//Types
import { SXMonthBoxProps } from '@/components/MonthBox/SXMonthBox.d'

const SXMonthBox = (props: SXMonthBoxProps) => {
    const { name, className, value, onValueChanged, read, ...rest } = props;

    return (
        <DateBox
            name={name}
            className={className}
            value={value}
            onValueChanged={onValueChanged}
            readOnly={read == "Y" ? true : false}

            type="date"
            displayFormat="yyyy-MM"
            dateSerializationFormat='yyyy-MM'
            pickerType="calendar"
            useMaskBehavior={true}
            calendarOptions={{
                maxZoomLevel: "year",
                minZoomLevel: "year",
            }}

            {...rest}
        />
    );
}

export default SXMonthBox;

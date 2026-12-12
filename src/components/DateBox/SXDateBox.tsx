//**********************************
// Page        : Custom DateBox 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//DevExtreme
import { DateBox } from 'devextreme-react/date-box';

//Types
import { SXDateBoxProps } from '@/components/DateBox/SXDateBox.d'

const SXDateBox = (props: SXDateBoxProps) => {
    const { name, className, value, onValueChanged, read, mode = 'date', ...rest } = props;

    // mode에 따른 설정
    const getConfig = () => {
        switch (mode) {
            case 'time':
                return {
                    type: 'time' as const,
                    displayFormat: 'HH:mm',
                    pickerType: 'list' as const,
                    interval: 30,
                };
            case 'datetime':
                return {
                    type: 'datetime' as const,
                    displayFormat: 'yyyy-MM-dd HH:mm',
                    dateSerializationFormat: 'yyyy-MM-ddTHH:mm:ss',
                    pickerType: 'calendar' as const,
                };
            default: // 'date'
                return {
                    type: 'date' as const,
                    displayFormat: 'yyyy-MM-dd',
                    dateSerializationFormat: 'yyyy-MM-dd',
                    pickerType: 'calendar' as const,
                };
        }
    };

    const config = getConfig();

    return (
        <DateBox
            name={name}
            className={className}
            value={value}
            onValueChanged={onValueChanged}
            readOnly={read == "Y" ? true : false}
            useMaskBehavior={true}
            {...config}
            {...rest}
        />
    );
}

export default SXDateBox;
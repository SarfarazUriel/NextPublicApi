//**********************************
// Page        : Custom SelectBox 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//DevExtreme
import { SelectBox } from 'devextreme-react/select-box';

//Types
import { SXSelectBoxProps } from '@/components/SelectBox/SXSelectBox.d'

const SXSelectBox = (props: SXSelectBoxProps) => {
    const { name, className, value, onValueChanged, read, dataSource, clear, ...rest } = props;

    const displayExpr = (item) => {
        if (!item) return "";

        return `[${item.TYPECD}] ${item.TYPENM}`;
    };

    return (
        <SelectBox
            name={name}
            className={className}
            value={value}
            onValueChanged={onValueChanged}
            readOnly={read == "Y" ? true : false}

            dataSource={dataSource}
            valueExpr="TYPECD"
            displayExpr={displayExpr}
            searchEnabled={true}
            searchMode="contains"
            showClearButton={clear == "N" ? false : true}

            {...rest}
        />
    );
}

export default SXSelectBox;

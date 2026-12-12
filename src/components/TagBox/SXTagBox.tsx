//**********************************
// Page        : Custom TagBox 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//DevExtreme
import { TagBox } from 'devextreme-react/tag-box';

//Types
import { SXTagBoxProps } from '@/components/TagBox/SXTagBox.d'

const SXTagBox = (props: SXTagBoxProps) => {
    const { name, className, value, onValueChanged, read, dataSource, ...rest } = props;

    return (
        <TagBox
            name={name}
            className={className}
            value={value}
            onValueChanged={onValueChanged}
            readOnly={read == "Y" ? true : false}

            dataSource={dataSource}
            valueExpr="COMM_CD"
            searchEnabled={true}
            searchMode="contains"
            showClearButton={true}
            showSelectionControls={true}
            applyValueMode="useButtons"

            {...rest}
        />
    );
}

export default SXTagBox;

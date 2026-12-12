export type SXSearchBoxProps = {
    widthCd?: number;
    widthNm?: number;
    value1: TextBoxTypes.value;
    value2: TextBoxTypes.value;
    onValueChanged1: TextBoxTypes.ValueChangedEvent
    onValueChanged2: TextBoxTypes.ValueChangedEvent
    jsonfilter?: Record<string, any>;
    onSelect: TextBoxTypes.ValueChangedEvent

    typeValue: string;
    isValid?: boolean;
    readOnly?: boolean;
}
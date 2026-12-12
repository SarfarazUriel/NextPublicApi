import SelectBox from 'devextreme-react/select-box';

export type SXSelectBoxProps = React.ComponentProps<typeof SelectBox> & {
    name?: string,
    className?: string,
    value?: SelectBoxTypes.value;
    onValueChanged?: SelectBoxTypes.ValueChangedEvent
    read?: 'Y' | 'N' | null;

    clear?: 'Y' | 'N' | null;
    dataSource?: any[];
}
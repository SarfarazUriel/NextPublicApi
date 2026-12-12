import RadioGroup from 'devextreme-react/radio-group';

export type SXRadioGroupProps = React.ComponentProps<typeof RadioGroup> & {
    name?: string,
    className?: string,
    value?: RadioGroupTypes.value;
    onValueChanged?: RadioGroupTypes.ValueChangedEvent
    read?: 'Y' | 'N' | null;

    dataSource: any[];
}
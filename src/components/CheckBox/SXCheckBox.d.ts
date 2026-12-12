import CheckBox from 'devextreme-react/check-box';

export type SXCheckBoxProps = React.ComponentProps<typeof CheckBox> & {
    name?: string,
    className?: string,
    value?: CheckBoxTypes.value;
    onValueChanged?: CheckBoxTypes.ValueChangedEvent
    read?: 'Y' | 'N' | null;
}
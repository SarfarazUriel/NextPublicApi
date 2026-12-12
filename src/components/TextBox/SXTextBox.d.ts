import TextBox from 'devextreme-react/text-box';

export type SXTextBoxProps = React.ComponentProps<typeof TextBox> & {
    name?: string,
    className?: string,
    value?: TextBoxTypes.value;
    onValueChanged?: TextBoxTypes.ValueChangedEvent
    read?: 'Y' | 'N' | null;
}
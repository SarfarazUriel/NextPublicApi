import TextArea from 'devextreme-react/text-area';

export type SXTextAreaProps = React.ComponentProps<typeof TextArea> & {
    name?: string,
    className?: string,
    value?: TextAreaTypes.value;
    onValueChanged?: TextAreaTypes.ValueChangedEvent
    read?: 'Y' | 'N' | null;

    height?: string,
}
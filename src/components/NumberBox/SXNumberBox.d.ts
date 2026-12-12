import NumberBox from 'devextreme-react/number-box';

export type SXNumberBoxProps = React.ComponentProps<typeof NumberBox> & {
    name?: string,
    className?: string,
    value?: NumberBoxTypes.value;
    onValueChanged?: NumberBoxTypes.ValueChangedEvent
    read?: 'Y' | 'N' | null;
}
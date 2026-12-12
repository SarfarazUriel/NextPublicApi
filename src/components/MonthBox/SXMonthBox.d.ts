import DateBox from 'devextreme-react/date-box';

export type SXMonthBoxProps = React.ComponentProps<typeof DateBox> & {
    name?: string,
    className?: string,
    value?: DateBoxTypes.value;
    onValueChanged?: DateBoxTypes.ValueChangedEvent
    read?: 'Y' | 'N' | null;
}
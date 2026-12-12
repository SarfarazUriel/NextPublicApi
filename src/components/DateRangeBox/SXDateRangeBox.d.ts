import { DateRangeBox } from 'devextreme-react/date-range-box';

export type SXDateRangeBoxProps = React.ComponentProps<typeof DateRangeBox> & {
    className?: string;
    value?: DateRangeBoxTypes.value;
    onValueChanged?: DateRangeBoxTypes.ValueChangedEvent;
    read?: 'Y' | 'N' | null;
}
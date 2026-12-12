import DateBox from 'devextreme-react/date-box';
import { DateBoxTypes } from 'devextreme-react/date-box';

export type SXDateBoxProps = Omit<React.ComponentProps<typeof DateBox>, 'mode'> & {
    name?: string,
    className?: string,
    value?: DateBoxTypes.value,
    onValueChange?: DateBoxTypes.ValueChangedEvent
    read?: 'Y' | 'N' | null;
    mode?: 'date' | 'time' | 'datetime';
}
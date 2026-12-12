import TextBox from 'devextreme-react/text-box';

export type SXTextLangBoxProps = React.ComponentProps<typeof TextBox> & {
    name: string,
    className?: string,
    value?: TextBoxTypes.value;
    onValueChanged?: TextBoxTypes.ValueChangedEvent
    read?: 'Y' | 'N' | null;

    tableName: string;
    valueSet: Record<string, any>;
    onSelect?: (string) => void;
    menuInfo?: any[];
}
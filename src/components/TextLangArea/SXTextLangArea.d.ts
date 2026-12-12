import TextArea from 'devextreme-react/text-area';

export type SXTextLangAreaProps = React.ComponentProps<typeof TextArea> & {
    name: string,
    className?: string,
    value?: TextAreaTypes.value;
    onValueChanged?: TextAreaTypes.ValueChangedEvent
    read?: 'Y' | 'N' | null;

    tableName: string;
    valueSet: Record<string, any>;
    onSelect?: (string) => void;
    menuInfo?: any[];
}
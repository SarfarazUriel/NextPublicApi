import { HtmlEditor } from 'devextreme-react/html-editor';

export type SXHtmlEditorProps = React.ComponentProps<typeof HtmlEditor> & {
    name?: string,
    className?: string,
    value?: HtmlEditorTypes.value;
    onValueChanged?: HtmlEditorTypes.ValueChangedEvent
    read?: 'Y' | 'N' | null;
}
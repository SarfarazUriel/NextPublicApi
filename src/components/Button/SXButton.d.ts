import Button from 'devextreme-react/button';

export type SXButtonProps = React.ComponentProps<typeof Button> & {
    buttonKey: string;
    buttonText?: string;
    buttonIcon?: string;
    onButtonAction?: (e: ButtonTypes.ClickEvent, action: string, text?: string) => Promise<void> | void | undefined;
}
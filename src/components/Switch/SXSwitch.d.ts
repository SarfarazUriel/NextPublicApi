import Switch from 'devextreme-react/switch';

export type SXSwitchProps = React.ComponentProps<typeof Switch> & {
    name?: string,
    className?: string,
    value?: SwitchTypes.value;
    onValueChanged?: SwitchTypes.ValueChangedEvent
    read?: 'Y' | 'N' | null;
}
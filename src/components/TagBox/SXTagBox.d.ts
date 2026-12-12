import TagBox from 'devextreme-react/tag-box';

export type SXTagBoxProps = React.ComponentProps<typeof TagBox> & {
    name?: string,
    className?: string,
    value?: TagBoxTypes.value;
    onValueChanged?: TagBoxTypes.ValueChangedEvent
    read?: 'Y' | 'N' | null;

    dataSource?: any[];
}
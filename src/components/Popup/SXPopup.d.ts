import Popup from 'devextreme-react/popup';

export type SXPopupProps = React.ComponentProps<typeof Popup> & {
    title?: string,
    width: number,
    height: number,
    visible: boolean,
    onHiding: () => void,
    children?: React.ReactNode,
}
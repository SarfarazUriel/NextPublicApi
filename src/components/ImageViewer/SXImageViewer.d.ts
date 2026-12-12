export type SXImageViewerProps = React.ComponentProps<typeof FileUploader> & {
    name?: string,
    className?: string,
    value?: String,
    read?: boolean,

    menuId?: string,
}
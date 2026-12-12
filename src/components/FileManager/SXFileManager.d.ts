

export type SXFileManagerProps = React.ComponentProps<typeof FileManager> & {
    name?: string,
    isCreate?: Boolean,
    isMove?: Boolean,
    isDelete?: Boolean,
    isRename?: Boolean,
    isUpload?: Boolean,
    isDownload?: Boolean,
}
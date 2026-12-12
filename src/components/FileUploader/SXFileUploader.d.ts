

export type SXFileUploaderProps = React.ComponentProps<typeof FileUploader> & {
    name?: string,
    isMultiple?:Boolean,
    fileAccept? : '*' | 'Image/*' | 'video/*' | 'application/pdf' | '.xls,.xlsx' ,
    className?: string,
    formID?: string,    
    read?: boolean,
    value?: String,
    delTitle?: String;
    delMessage?: String;
}
//**********************************
// Page        : Custom ImageViewer 
// Creator     : Choi Sung il 
//**********************************

//React & Next.js
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

//DevExtreme
import { FileUploader } from 'devextreme-react';
import { confirm } from 'devextreme/ui/dialog';

//Utils
import i18n from '@/utils/Helper/i18n';
import { postApi, showToast } from '@/utils';

//Zustand store
import { useAuthStore } from '@/store/authStore';

//Types
import { SXImageViewerProps } from '@/components/ImageViewer/SXImageViewer.d'

const SXImageViewer = (props: SXImageViewerProps) => {
    const { value, read, menuId, onChange, ...rest } = props;

    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    const [selectedFiles, setSelectedFiles] = useState('');
    const [fileList, setFileList] = useState<any[]>([]);
    const [val, setVal] = useState(value || '');

    useEffect(() => {
        setSelectedFiles(value);

        setVal(value);
    }, [selectedFiles]);

    //Mount
    useEffect(() => {
        getFile(selectedFiles);
        handleChange(selectedFiles);
    }, [selectedFiles]);

    //이미지 가져오기 
    async function getFile(fileList?: String) {
        try {
            if (fileList.length <= 0) {
                setFileList([]);
                return;
            }

            const response = await postApi('/api/GET_FILE_INFO_LIST', {
                A_FILEID: fileList,
            });

            if (response.ErrorCode === 0) {
                const searchList = response.outds1;
                setFileList(searchList);
            }
            else {
                setFileList([])
            }
        }
        catch (ex) {
            setFileList([])
        }
    }

    //이미지 다운로드 
    const downloadFile = (info: any) => {
        const fileUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}` + `${info.FILE_PATH}`;
        /*const link = document.createElement('a');

        link.href = fileUrl;
        link.download = info.FILENM;
        document.body.appendChild(link);

        link.click();
        document.body.removeChild(link);*/

        fetch(fileUrl)
            .then((response) => response.blob())
            .then((blob) => {
            const url = window.URL.createObjectURL(new Blob([blob]));
            const a = document.createElement("a");
            a.href = url;
            //a.setAttribute("download", "My_Picture.jpg");
            a.download = info.FILENM;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a); 
            
            })
            .catch((error) => {
            console.error("파일 다운로드 오류:", error);
        });
    };

    //이미지 제거 
    const removeFile = async (info: any) => {
        const result = await confirm(glossary("CONFIRM_DEL"), message("MSG0002"));

        if (result) {
            const fileSeq = `${info.FILEID}`;
            const fileArray = selectedFiles.split(",");
            let FileList = "";

            fileArray.forEach(element => {
                if (element != fileSeq) {
                    if (FileList.length == 0) {
                        FileList = element
                    }
                    else {
                        FileList = FileList + "," + element
                    }
                }
            });

            setSelectedFiles(FileList)
        }
    };

    //이미지 파일 View
    const viewFile = (info: any) => {
        const fileUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}` + `${info.FILE_PATH}`;

        window.open(fileUrl, '_blank');
    };

    //이미지 파일 업로드 완료 후 
    function onFileUploaded(e) {
        const responseText = e.request.response;
        const data = JSON.parse(responseText);

        setVal('');
        if (value == null || value.length == 0)
            setSelectedFiles(prev => prev == null ? data.url : prev + "," + data.url)
        else
            setSelectedFiles(prev => prev.length == 0 ? data.url : prev + "," + data.url)

        getFile(selectedFiles);
    }

    const handleChange = (e) => {
        const newVal = e;

        if (val != newVal) {
            setSelectedFiles(newVal)
            setVal(newVal);
            onChange?.(newVal);
        }
    };

    function fnGetFileSize(filesize) {
        if (filesize == 0) {
            return '0 bytes';
        }

        var text = ['bytes', 'KB', 'MB', 'GB', 'TB', 'PB'];
        var e = Math.floor(Math.log(filesize) / Math.log(1024));

        return (filesize / Math.pow(1024, e)).toFixed(2) + " " + text[e];
    }

    const uploaderCustomData = {
        SYSCD: process.env.NEXT_PUBLIC_API_SYSTEM_CODE,
        MENUID: menuId,
        ACTION: "INSERT",
        LANGCD: i18n.language,
        CORCD: useAuthStore.getState()?.userInfo?.[0]?.CORCD ?? "",
        BIZCD: useAuthStore.getState()?.userInfo?.[0]?.BIZCD ?? "",
        USERID: useAuthStore.getState()?.userInfo?.[0]?.USERID ?? "",
        FILE_LOC: "FS",
    };

    return (
        <div>
            <FileUploader
                multiple={false}
                accept={"image/*"}
                uploadMode={"instantly"}
                uploadUrl="/api/FILE_UPLOAD"
                uploadCustomData={uploaderCustomData}
                onUploaded={onFileUploaded}
                showFileList={false}
                readOnly={read}
                visible={!read && fileList.length === 0}

                {...rest}
            >
            </FileUploader>
            <div>
                {fileList.map((fileInfo: any) => {
                    return (
                        <div key={fileInfo.FILEID}
                            style={{
                                //display: 'flex',
                                alignItems: 'center',
                                marginBottom: '10px',
                                border: '1px solid #eee',
                                padding: '5px'
                            }}>

                            <img
                                src={`${process.env.NEXT_PUBLIC_API_BASE_URL}` + fileInfo.FILE_PATH}
                                alt={fileInfo.FILENM}
                                style={{ height: '120px', objectFit: 'fill', marginRight: '10px', display:'inline' }}
                                onClick={() => viewFile(fileInfo)}
                            />

                            <div style={{ flexGrow: 1 }}>
                                <span>{fileInfo.FILENM + " (" + fnGetFileSize(fileInfo.FILE_SIZE) + ")"}</span>

                                <span
                                    className='dx-icon-download'
                                    style={{ marginLeft: "10px", cursor: "pointer" }}
                                    onClick={() => downloadFile(fileInfo)}
                                ></span>

                                <span
                                    className='dx-icon-search'
                                    style={{ marginLeft: "5px", cursor: "pointer" }}
                                    onClick={() => viewFile(fileInfo)}
                                ></span>

                                <span
                                    className='dx-icon-clear'
                                    style={{ visibility: (read ? "hidden" : "visible"), marginLeft: "5px", cursor: "pointer" }}
                                    onClick={async () => removeFile(fileInfo)}
                                ></span>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    );
}

export default SXImageViewer;


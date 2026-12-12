//**********************************
// Page        : Custom FileUploader 
// Creator     : Lim
//**********************************

//React & Next.js
import React, { useMemo, useState, useCallback, useEffect, useImperativeHandle } from 'react';

//DevExtreme
import { CheckBox, FileUploader } from 'devextreme-react';

//Utils
import i18n from '@/utils/Helper/i18n';

//Zustand store
import { useAuthStore } from '@/store/authStore';

//Types
import { SXFileUploaderProps } from '@/components/FileUploader/SXFileUploader.d'
import { postApi } from '@/utils';
import { useTranslation } from 'react-i18next';
import { confirm } from 'devextreme/ui/dialog';

const SXFileUploader = (props: SXFileUploaderProps) => {
    const { name, isMultiple, fileAccept, className, formID, read, value, delTitle, delMessage, onChange, ...rest } = props;

    // file 변수
    const [selectedFiles, setSelectedFiles] = useState('');
    const [FileList, setFileList] = useState<any[]>([]);
    
//    setSelectedFiles(prev => prev.length == 0 ?data.url : prev + "," + data.url)
    useEffect(() => {
        setSelectedFiles(value);
        //setSelectedFiles(value == null ? '' : value);
        setVal(value);
    }, [selectedFiles]);

    //Mount
    useEffect(() => {        
        GetFileInfo(selectedFiles); 
        handleChange(selectedFiles);
    }, [selectedFiles]);

    async function GetFileInfo(fileList?:String) {
        try {  
                if(fileList.length <= 0)
                {
                    setFileList([]);
                    return;
                }
                
                const response = await postApi('/api/GET_FILE_INFO_LIST', {
                    A_FILEID: fileList,
                });

                if (response.ErrorCode === 0) {
                    const searchList = response.outds1;
                    setFileList(searchList);                
                } else {
                    setFileList([])
                }
            } catch (ex) {
                            
            } 
    }

    const [isDownloading, setIsDownloading] = useState(false);
    const downloadFile = (info:any) => {
        const fileUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}` + `${info.FILE_PATH}`;

        // 25-11-12 : LIM.. 수정
       /* const link = document.createElement('a');
        link.href = fileUrl; // 경로
        link.download = info.FILENM; // 저장될 파일 이름
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);*

        /* 저장된 항목은 다운로드가 되지 않음.*/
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

    const RemoveFile = async (info:any) => {    
        
        const result = await confirm(delMessage, delTitle);

        if (result) {
            const fileSeq = `${info.FILEID}`;

            const fileArray = selectedFiles.split(",");
            let FileList = "";

            fileArray.forEach(element => {
                if(element != fileSeq)
                {
                    if(FileList.length == 0)
                    {
                        FileList = element
                    }
                    else
                    {
                        FileList = FileList + "," + element
                    }
                }
            });
            setSelectedFiles(FileList)
        }
    };

    //이미지 파일 View
    const ViewFile = (info:any) => {
        const fileUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}` + `${info.FILE_PATH}`;

        window.open(fileUrl, '_blank');
    };
    /* 체크.. 안씀..
    const [checkedFiles, setCheckedFiles] = useState('');
    const checkFile = (info:any, e:any) => {
        //FileList
        const fileSeq = `${info.FILEID}`;

        var isCheck = e.target.checked;

        const fileArray = checkedFiles.split(",");
        let FileList = "";

        //FileList
        if(isCheck)
        {
            FileList = checkedFiles;
            
            if(FileList.length == 0)
            {
                FileList = fileSeq
            }
            else
            {
                FileList = FileList + "," + fileSeq
            }
        }
        else
        {
            fileArray.forEach(element => {
            if(element != fileSeq)
            {
                if(FileList.length == 0)
                {
                    FileList = element
                }
                else
                {
                    FileList = FileList + "," + element
                }
            }
        });
        }
        
        setCheckedFiles(FileList);
    };
    */

    function OnFileUploaded(e)
    {
        const responseText = e.request.response;
        const data = JSON.parse(responseText); 
   
        setVal('');
        if(value == null || value.length == 0)
            setSelectedFiles(prev => prev == null ? data.url : prev + "," + data.url)
        else
            setSelectedFiles(prev => prev.length == 0 ? data.url : prev + "," + data.url)

        GetFileInfo(selectedFiles);
    }
    const [val, setVal] = useState(value || '');
    
    const handleChange = (e) => {
        const newVal = e;

        if(val != newVal){
            setSelectedFiles(newVal)
            setVal(newVal);
            onChange?.(newVal); // 부모에게 값 전달
        }
    };

    function fnGetFileSize(filesize)
    {
        var text = ['bytes', 'KB', 'MB', 'GB', 'TB', 'PB'];
        var e = Math.floor(Math.log(filesize) / Math.log(1024));

        return (filesize / Math.pow(1024, e)).toFixed(2) + " " + text[e];
    }

    const uploaderCustomData = {
        SYSCD: process.env.NEXT_PUBLIC_API_SYSTEM_CODE,
        MENUID: formID,
        ACTION: "INSERT",
        LANGCD: i18n.language,
        CORCD: useAuthStore.getState()?.userInfo?.[0]?.CORCD ?? "",
        BIZCD: useAuthStore.getState()?.userInfo?.[0]?.BIZCD ?? "",
        USERID: useAuthStore.getState()?.userInfo?.[0]?.USERID ?? "",
        FILE_LOC : "FS",
    };

    return (
        <div>
            <FileUploader
                multiple={isMultiple}
                accept={fileAccept}
                uploadMode={"instantly"}
                uploadUrl="/api/FILE_UPLOAD" 
                uploadCustomData={uploaderCustomData} //Formid:formID
                onUploaded={OnFileUploaded}               
                showFileList={false}
                readOnly={read}
                visible={read? false : true}
              
                {...rest}
            >
            </FileUploader>
            <div>
                {FileList.map((fileInfo:any) => {
                return (
                        <div key={fileInfo.FILEID} >
                            {/*<input type='checkbox' style={{marginRight:"10px"}} onChange={(e)=> checkFile(fileInfo, e)}></input>  pitem == null ? '' : pitem?.key,*/}

                            
                            <span className='dx-icon-clear' style={{visibility:(read? "hidden" : "visible"),  width:"80px", marginRight:"5px", cursor:"pointer"}} onClick={async ()=> RemoveFile(fileInfo)}></span>
                                                       
                            <span>{fileInfo.FILENM + "    (" + fnGetFileSize(fileInfo.FILE_SIZE) + ")"}</span>
                            <span className='dx-icon-download' style={{width:"80px", marginLeft:"5px", cursor:"pointer"}} onClick={()=> downloadFile(fileInfo)}></span>
                            <span className='dx-icon-search' style={{width:"80px", marginLeft:"5px", cursor:"pointer", visibility:
                                fileInfo.FILE_TYPE == 'jpg' || fileInfo.FILE_TYPE == 'png' || fileInfo.FILE_TYPE == 'jpeg' ? 'visible' : 'hidden'
                            }} onClick={()=> ViewFile(fileInfo)}></span>
                            
                        </div>  
                        ) 
                    }
                )      
                }

            </div>
        </div>
        
        
    );
}

export default SXFileUploader;


//**********************************
// Page        : Custom FileManager 
// Creator     : Lim
//**********************************

//React & Next.js
import React, { useState, useEffect, useRef, useCallback } from 'react';

//DevExtreme
import FileManager, { Permissions, FileManagerTypes, FileSelectionItem, Toolbar, Item } from 'devextreme-react/file-manager';

//Utils
import i18n from '@/utils/Helper/i18n';
import { postApi, showToast } from '@/utils';
import { postFormDataApi } from '@/utils/Helper/api';

//Hooks
import { useMessageInfo } from '@/hooks';

//Types
import { SXFileManagerProps } from '@/components/FileManager/SXFileManager.d'



const SXFileManager = (props: SXFileManagerProps) => {
    const { name, isCreate = false, isMove = false, isDelete = false, isRename = false, isUpload = false, isDownload = false, ...rest } = props;

    const [isDownloading, setIsDownloading] = useState(false);
    const { message } = useMessageInfo();

    const fileManagerInstanceRef = useRef(null); // ✅ 실제 instance 저장용

    const handleInitialized = (e) => {
        fileManagerInstanceRef.current = e.component; // ✅ 내부 instance 저장
    };

    const forceRefresh = () => {
        //fileManagerInstanceRef.current?.refresh(); // ✅ 여기선 작동함!
        GetFileItem();
    };

    // File Manager
    const [currentPath, setCurrentPath] = useState('');
    const [fileItems, setFileItems] = useState([]);

    const onCurrentDirectoryChanged = useCallback((e: FileManagerTypes.CurrentDirectoryChangedEvent) => {
        setCurrentPath(e.component.option('currentPath'));
    }, [setCurrentPath]);

    useEffect(() => {
        GetFileItem();

        setTimeout(forceRefresh, 500);
    }, []);

    //async function GetFileItem() {
    const GetFileItem = async () => {
        try {
            //fileManagerRef.current?.refresh();

            const response = await postApi('/api/GET_FILE_CATEGORY', {
                A_CATE_SEQ: '0',
            });

            if (response.ErrorCode === 0) {
                const searchList = response.outds1;

                setFileItems(searchList);


            } else {
                setFileItems([])
            }
        } catch (ex) {

        }
    }

    // 디렉토리 생성
    const handleDirectoryCreated = async (e: FileManagerTypes.DirectoryCreatedEvent) => {
        // pitem == null ? '' : pitem?.key,
        const response = await postApi('/api/UPDATE_FILE_CATEGORY', {
            A_JOB: 'CREATE',
            A_CATE_SEQ: '',
            A_PAR_SEQ: e.parentDirectory.dataItem == null ? '' : e.parentDirectory.dataItem.key,
            A_CATE_NM: e.name,
        });


        if (response.ErrorCode === 0) {
            setCurrentPath(e.parentDirectory.path + "/" + e.name);
            GetFileItem();
        } else {

        }
    };

    const handleItemRenamed = async (e: FileManagerTypes.ItemRenamedEvent) => {
        const item = e.sourceItem;


        // 폴더일경우        
        if (item.isDirectory) {
            const response = await postApi('/api/UPDATE_FILE_CATEGORY', {
                A_JOB: 'RENAME',
                A_CATE_SEQ: item.dataItem.key,
                A_PAR_SEQ: '',
                A_CATE_NM: e.itemName,
            });


            if (response.ErrorCode === 0) {
                setCurrentPath(item.pathKeys[0] + "/" + item.dataItem.name);
                GetFileItem();
            } else {
            }
        }
        else // 파일일경우
        {
            const response = await postApi('/api/UPDATE_FILE_INFO', {
                A_CORCD: '1000',
                A_JOB: 'RENAME',
                A_CATE_SEQ: '',
                A_FILEID: item.dataItem.seq,
                A_FILENM: item.dataItem.name,
            });


            if (response.ErrorCode === 0) {
                GetFileItem();
            } else {
                GetFileItem();
            }
        }
    };

    const handleItemDeleted = async (e: FileManagerTypes.ItemDeletedEvent) => {
        const item = e.item;

        // 폴더일경우        
        if (item.isDirectory) {
            const response = await postApi('/api/UPDATE_FILE_CATEGORY', {
                A_JOB: 'DELETE',
                A_CATE_SEQ: item.dataItem.key,
                A_PAR_SEQ: '',
                A_CATE_NM: item.dataItem.name,
            });


            if (response.ErrorCode === 0) {
                setCurrentPath(item.pathKeys[0]);
                GetFileItem();
            } else {
                showToast(message('ERROR') + `: ` + message(response.ErrorMsg), 'error', 3000);
                GetFileItem();
            }
        }
        else {
            const response = await postApi('/api/UPDATE_FILE_INFO', {
                A_JOB: 'MOVE',
                A_CATE_SEQ: '',
                A_FILEID: item.dataItem.seq,
                A_FILENM: '',
            });


            if (response.ErrorCode === 0) {
                GetFileItem();
            } else {
                showToast(message('ERROR') + `: ` + message(response.ErrorMsg), 'error', 3000);
                GetFileItem();
            }
        }
    };

    const handleItemCopied = async (e: FileManagerTypes.ItemCopiedEvent) => {
        const item = e.sourceItem.dataItem;
        const pitem = e.parentDirectory.dataItem;
        // 폴더일경우        
        if (item.isDirectory) {
            const response = await postApi('/api/UPDATE_FILE_CATEGORY', {
                A_CORCD: '1000',
                A_JOB: 'COPY',
                A_CATE_SEQ: item.key,
                A_PAR_SEQ: pitem == null ? '0' : pitem?.key,
                A_CATE_NM: item.name,
            });


            if (response.ErrorCode === 0) {
                setCurrentPath(e.itemPath);
                GetFileItem();
            } else {
                showToast(message('ERROR') + `: ` + message(response.ErrorMsg), 'error', 3000);
                GetFileItem();
            }
        }
        else // 파일일경우
        {
            const response = await postApi('/api/UPDATE_FILE_INFO', {
                A_CORCD: '1000',
                A_JOB: 'COPY',
                A_CATE_SEQ: pitem == null ? '0' : pitem?.key,
                A_FILEID: item.seq,
                A_FILENM: item.name,
            });


            if (response.ErrorCode === 0) {
                GetFileItem();
            } else {
                GetFileItem();
            }
        }
    };

    const handleItemMoved = async (e: FileManagerTypes.ItemMovedEvent) => {
        const item = e.sourceItem.dataItem;
        const pitem = e.parentDirectory.dataItem;
        // 폴더일경우 prev.length == 0 ?data.url : prev + "," + data.url
        if (item.isDirectory) {
            const response = await postApi('/api/UPDATE_FILE_CATEGORY', {
                A_CORCD: '1000',
                A_JOB: 'MOVE',
                A_CATE_SEQ: item.key,
                A_PAR_SEQ: pitem == null ? '' : pitem?.key,
                A_CATE_NM: item.name,
            });


            if (response.ErrorCode === 0) {
                setCurrentPath(e.itemPath);
                GetFileItem();
            } else {
                showToast(message('ERROR') + `: ` + message(response.ErrorMsg), 'error', 3000);
                GetFileItem();
            }
        }
        else // 파일일경우
        {
            const response = await postApi('/api/UPDATE_FILE_INFO', {
                A_CORCD: '1000',
                A_JOB: 'MOVE',
                A_CATE_SEQ: pitem == null ? '' : pitem?.key,
                A_FILEID: item.seq,
                A_FILENM: item.name,
            });


            if (response.ErrorCode === 0) {
                GetFileItem();
            } else {
                GetFileItem();
            }
        }
    };

    const handleonFileUploading = async (e) => {
        const UpoadFile = e.fileData; // ✅ 실제 File 객체
        const fileName = UpoadFile.name;
        const fileSize = UpoadFile.size;

        // FormData 생성
        const formData = new FormData();
        formData.append('file', UpoadFile);              // ✅ 파일 자체

        try {
            Object.values(UpoadFile).forEach((file) => formData.append("file", UpoadFile));

            const response = await postFormDataApi('/api/FILE_UPLOAD_FM', {
                A_JOB: 'UPLOAD',
                A_FILE_LOC: e.destinationDirectory.dataItem == null ? '0' : e.destinationDirectory.dataItem?.key,

            }, formData)

            if (response.ErrorCode === 0) {
                GetFileItem();

            } else {
                showToast(message('ERROR') + `: ` + message(response.ErrorMsg), 'error', 3000);
                GetFileItem();
            }


        } catch (err) {
            GetFileItem();
            console.error('업로드 전 처리 에러:', err);
            // 필요 시 업로드 취소
            // e.cancel = true;
        }
    };

    const handleItemDownloading = (e) => {
        // 추가로 브라우저 기본 동작도 방지 (권장)
        e.event && e.event.preventDefault?.();
        e.cancel = true;

        const fileUrl = `${e.item.dataItem.key}`;
        setIsDownloading(true);

        fetch(fileUrl)
            .then((response) => response.blob())
            .then((blob) => {
                const url = window.URL.createObjectURL(new Blob([blob]));
                const a = document.createElement("a");
                a.href = url;
                //a.setAttribute("download", "My_Picture.jpg");
                a.download = e.item.name;
                document.body.appendChild(a);
                a.click();
                a.remove();
                window.URL.revokeObjectURL(url);
                document.body.removeChild(a);

                setIsDownloading(false);
            })
            .catch((error) => {
                console.error("파일 다운로드 오류:", error);
                setIsDownloading(false);
            });

        setTimeout(forceRefresh, 500);
    };

    return (
        <div>
            <FileManager
                onInitialized={handleInitialized}
                currentPath={currentPath}
                fileSystemProvider={fileItems}
                onDirectoryCreated={handleDirectoryCreated}
                onItemRenamed={handleItemRenamed}
                onItemDeleted={handleItemDeleted}
                onItemCopied={handleItemCopied}
                onItemMoved={handleItemMoved}
                onCurrentDirectoryChanged={onCurrentDirectoryChanged}
                onItemDownloading={handleItemDownloading}
                onFileUploading={handleonFileUploading}

            >
                <Toolbar>
                    <Item name="showNavPane" visible={true} />
                    <Item name="separator" />
                    <Item name="create" />
                    <Item name="refresh" />
                    <Item name="separator" location="after" />
                    <Item name="switchView" />

                    <FileSelectionItem name="rename" />
                    <FileSelectionItem name="separator" />
                    <FileSelectionItem name="delete" />
                    <FileSelectionItem name="separator" />
                    <FileSelectionItem name="refresh" />
                    <FileSelectionItem name="clearSelection" />
                </Toolbar>
                <Permissions
                    create={isCreate}
                    copy={false}
                    move={isMove}
                    delete={isDelete}
                    rename={isRename}
                    upload={isUpload}
                    download={isDownload}>
                </Permissions>
            </FileManager>
        </div>


    );
}

export default SXFileManager;


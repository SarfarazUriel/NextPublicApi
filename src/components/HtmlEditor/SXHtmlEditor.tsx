//**********************************
// Page        : Custom HtmlEditor 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React, { useMemo, useState, useCallback, useRef, useEffect } from 'react';

//DevExtreme
import HtmlEditor, { Toolbar, Item, MediaResizing, ImageUpload, TableContextMenu, TableResizing, ToolbarItem, Command, Converter } from 'devextreme-react/html-editor';

//Utils
import i18n from '@/utils/Helper/i18n';

//Types
import { SXHtmlEditorProps } from '@/components/HtmlEditor/SXHtmlEditor.d'
import Quill from "devextreme-quill";

const SXHtmlEditor = (props: SXHtmlEditorProps) => {
    const { name, className, value, onValueChanged, read, ...rest } = props;

    const editorRef = useRef(null);

    const onEditorReady = (e) => {
        editorRef.current = e.component;

        const BlockEmbed = Quill.import("blots/block/embed");
        class Video extends BlockEmbed {
            static create(value: string) {
                const node = super.create(value);
                let embedUrl = value;

                //유튜브 주소 자동 변환
                if (value.includes("youtu.be")) {
                    const id = value.split("youtu.be/")[1].split(/[?&]/)[0];
                    embedUrl = `https://www.youtube.com/embed/${id}`;
                }
                else if (value.includes("youtube.com/watch?v=")) {
                    const id = value.split("v=")[1].split(/[?&]/)[0];
                    embedUrl = `https://www.youtube.com/embed/${id}`;
                }

                node.setAttribute("src", embedUrl);
                node.setAttribute("frameborder", "0");
                node.setAttribute("allowfullscreen", "true");
                node.setAttribute("width", "560");
                node.setAttribute("height", "315");

                return node;
            }
            static value(node: any) {
                return node.getAttribute("src");
            }
        }

        Video.blotName = "video";
        Video.className = "ql-video";
        Video.tagName = "iframe";

        Quill.register(Video, true);
    };

    //글자 사이즈
    const fontSizeValues = useMemo(() => ['8pt', '10pt', '12pt', '14pt', '18pt', '24pt', '36pt'], []);

    //글자 폰트
    const fontValues = useMemo(() => {
        const fontsByLang: Record<string, string[]> = {
            KO: ["굴림", "맑은 고딕", "궁서", "고딕", "신명조"],
            EN: ['Arial', 'Courier New', 'Georgia', 'Impact', 'Lucida Console', 'Tahoma', 'Times New Roman', 'Verdana'],
        };

        return fontsByLang[i18n.language];
    }, [i18n.language]);

    const headerValues = useMemo(() => [false, 1, 2, 3, 4, 5], []);

    const customButtonClick = useCallback(() => {
        const quill = editorRef.current;
        if (!quill) {
            return;
        }

        const url = window.prompt("YouTube 링크를 입력하세요:");
        if (url) {
            const range = quill.getSelection(true);
            quill.insertEmbed(range?.index || 0, "video", url);
        }
    }, []);

    const getToolbarButtonOptions = useMemo(() => ({
        hint: 'Insert Video Link',
        text: 'Insert Video Link',
        icon: 'link',
        onClick: customButtonClick,
    }), [customButtonClick]);


    const setWidth110 = useMemo(() => ({
        width: 110,
    }), []);

    const setWidth140 = useMemo(() => ({
        width: 140,
    }), []);

    return (
        <div>
            <HtmlEditor
                onInitialized={onEditorReady}

                name={name}
                className={className}
                value={value}
                onValueChanged={onValueChanged}
                readOnly={read == "Y" ? true : false}

                {...rest}
            >
                <MediaResizing enabled={true} />

                {read != "Y" && (
                    <>
                        <ImageUpload

                            fileUploaderOptions={
                                {
                                    onUploaded(e) {
                                        const responseText = e.request.response;
                                        const data = JSON.parse(responseText);
                                        const imageUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/image/Editor/` + data.url;

                                        const quill = editorRef.current.getQuillInstance();
                                        const range = quill.getSelection();

                                        if (range) {
                                            // 현재 선택된 범위(커서 위치)에 이미지 삽입
                                            quill.insertEmbed(range.index, "image", imageUrl);
                                            // 이미지 뒤로 커서 이동
                                            quill.setSelection(range.index + 1);
                                        } else {
                                            // 선택이 없으면 맨 끝에 삽입
                                            quill.insertEmbed(quill.getLength(), "image", imageUrl);
                                        }
                                    },
                                    // maxFileSize:4000000,
                                    accept: "image/*"
                                }
                            }

                            fileUploadMode="server" uploadUrl="/api/FILE_UPLOAD_EDITOR.do" tabs={['file', 'url']} uploadDirectory={`${process.env.NEXT_PUBLIC_API_BASE_URL}/image/Editor/`}
                        />
                        <TableContextMenu enabled={false} />
                        <TableResizing enabled={true} />
                        <Toolbar multiline={false} >
                            <Item name="undo" />
                            <Item name="redo" />

                            <Item name="separator" />

                            <Item name="size" acceptedValues={fontSizeValues} options={setWidth110} />
                            <Item name="font" acceptedValues={fontValues} options={setWidth110} />
                            <Item name="separator" />

                            <Item name="bold" />
                            <Item name="italic" />
                            <Item name="strike" />
                            <Item name="underline" />
                            <Item name="separator" />

                            <Item name="alignLeft" />
                            <Item name="alignCenter" />
                            <Item name="alignRight" />
                            <Item name="alignJustify" />
                            <Item name="separator" />

                            <Item name="orderedList" />
                            <Item name="bulletList" />
                            <Item name="separator" />

                            <Item name="header" acceptedValues={headerValues} options={setWidth140} />
                            <Item name="separator" />

                            <Item name="color" />
                            <Item name="background" />
                            <Item name="separator" />

                            <Item widget="dxButton" showText='inMenu' options={getToolbarButtonOptions} />

                            <Item name="separator" />
                            <Item name="clear" />
                            <Item name="codeBlock" />
                            <Item name="blockquote" />
                            <Item name="separator" />

                            <Item name="insertTable" />
                            <Item name="deleteTable" />
                            <Item name="insertRowAbove" />
                            <Item name="insertRowBelow" />
                            <Item name="deleteRow" />
                            <Item name="insertColumnLeft" />
                            <Item name="insertColumnRight" />
                            <Item name="deleteColumn" />

                        </Toolbar>
                    </>
                )}

            </HtmlEditor>
        </div>
    );
}

export default SXHtmlEditor;


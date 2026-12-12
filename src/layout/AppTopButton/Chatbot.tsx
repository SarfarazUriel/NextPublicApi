//**********************************
// Page        : AppTopButton - Chatbot
// Creator     : Choi Sung il
//**********************************

'use client';

// React & Next.js
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useTranslation } from 'next-i18next';

// DevExtreme
import Button from 'devextreme-react/button';
import { Popup } from 'devextreme-react/popup';

// Utils
import { postApi, postApiGetReader, showToast } from '@/utils';

const Chatbot = () => {
    const [visible, setVisible] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');

    const buttonRef = useRef(null);
    const textareaRef = useRef(null);
    const messagesRef = useRef(null);

    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    //팝업 보이기
    const showPopup = useCallback(() => {
        if (!visible) {
            setVisible(true);
        }
    }, [visible]);

    //팝업 숨기기
    const hidePopup = useCallback(() => {
        if (visible) {
            setVisible(false);
        }
    }, [visible]);

    //메시지 자동 스크롤 (synchronous)
    useEffect(() => {
        if (!messagesRef.current) return;
        messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }, [messages]);

    //textarea 자동 높이
    const resizeTextarea = () => {
        const el = textareaRef.current;
        if (!el) return;
        el.style.height = 'auto';
        el.style.height = Math.min(el.scrollHeight, 120) + 'px';
    };

    //메시지 전송(동기)
    const sendSynchronousMessage = async () => {
        if (!input.trim()) return;

        const userMessage = {
            id: Date.now(),
            role: 'user',
            text: input,
        };
        setMessages(prev => [...prev, userMessage]);

        setInput('');
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
        }

        const botResponseText = await postSynchronousMessage(input);

        const botMessage = {
            id: Date.now() + 1,
            role: 'bot',
            text: botResponseText.outds1,
        };
        setMessages(prev => {
            return [...prev, botMessage];
        });
    };

    //챗봇 메시지 전송(동기)
    const postSynchronousMessage = async (messageText) => {
        try {
            const response = await postApi('/api/OLLAMA_CHAT', {
                SEND_MESSAGE: messageText,
            });

            if (response.ErrorCode === 0) {
                return response.outds1;
            }
            else {
                showToast(response.ErrorMsg, 'error', 3000);
            }
        } catch (error) {
            showToast(message('ERROR') + `: ${error}`, 'error', 3000);
        }
    };

    //메시지 전송(스트리밍)
    const sendStreamingMessage = async () => {
        if (!input.trim()) return;

        const userMessage = {
            id: Date.now(),
            role: 'user',
            text: input,
        };

        const botMessageId = Date.now() + 1;
        const initialBotMessage = {
            id: botMessageId,
            role: 'bot',
            text: '',
        };

        setMessages(prev => [...prev, userMessage, initialBotMessage]);

        setInput('');
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
        }

        try {
            await postStreamingMessage(input, (newFullText) => {
                setMessages(prevMessages => {
                    return prevMessages.map(msg => {
                        if (msg.id === botMessageId) {
                            return { ...msg, text: newFullText };
                        }

                        return msg;
                    });
                });
            });
        }
        catch (error) {
            showToast(message('ERROR') + `: ${error}`, 'error', 3000);
        }
    };

    //챗봇 메시지 전송(스트리밍)
    const postStreamingMessage = async (messageText, updateCallback) => {
        let reader;

        try {
            const response = await postApiGetReader('/api/OLLAMA_CHAT_STREAM', {
                SEND_MESSAGE: messageText,
            });

            reader = response.body?.getReader();
            if (!reader) {
                throw new Error("Failed to get stream reader.");
            }

            const decoder = new TextDecoder('utf-8');
            let fullText = '';
            let buffer = '';

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });

                const lines = buffer.split('\n');
                buffer = lines.pop();

                for (let line of lines) {
                    line = line.trim();
                    if (!line) continue;

                    if (line.startsWith('data:')) {
                        line = line.replace(/^data:\s*/, '');
                    }

                    try {
                        const chatResponse = JSON.parse(line);
                        const content = chatResponse.result?.output?.text;

                        if (content) {
                            fullText += content;

                            updateCallback(fullText);
                        }
                    }
                    catch (e) {
                        buffer = line + '\n' + buffer;
                    }
                }
            }
        }
        catch (error) {
            showToast(message('ERROR') + `: ${error}`, 'error', 3000);
        }
        finally {
            if (reader) {
                reader.releaseLock();
            }
        }
    };

    //Enter 이벤트 
    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendStreamingMessage();
        }
    };

    return (
        <>
            <div ref={buttonRef} style={{ display: 'inline-block' }}>
                <Button
                    type="button"
                    className="p-link layout-topbar-button"
                    onClick={showPopup}
                >
                    <img
                        src="/image/main/topbar_ico_chatbot.svg"
                        style={{ width: '23px', height: '25px' }}
                        alt="알람"
                    />
                </Button>
            </div>

            <Popup
                width={350}
                height={620}
                visible={visible}
                dragEnabled={false}
                hideOnOutsideClick={true}
                onHiding={hidePopup}
                showTitle={false}
                showCloseButton={false}
                shading={false}
                position={{
                    my: 'right top',
                    at: 'right bottom',
                    of: buttonRef.current,
                    offset: '0 13',
                }}
            >
                <div className="chatbot-container">
                    <div className="chatbot-header">
                        <div className="header-left">
                            <div className="chat_new"><img src="/image/common/chat_new_btn.png" alt='' /></div>
                            <span>Chatbot</span>
                        </div>

                        <button className="header-close" onClick={hidePopup}>
                            <img src="/image/common/chat_close_btn.png" alt='' />
                        </button>
                    </div>

                    <div className="chatbot-messages" ref={messagesRef}>
                        {messages.map(msg => (
                            <div
                                key={msg.id}
                                className={`message-row ${msg.role === 'user' ? 'right' : 'left'}`}
                            >
                                <div className={`message-bubble ${msg.role}`}>
                                    <div className="message-text">
                                        {msg.text.split('\n').map((line, i) => (
                                            <div key={i}>{line}</div>
                                        ))}
                                    </div>

                                    {msg.role === 'bot' && (
                                        <div className="message-actions">
                                            <button
                                                className="copy-btn"
                                                onClick={() => navigator.clipboard.writeText(msg.text)}
                                            >
                                                <img src="/image/common/chat_copy_btn.png" alt='' />
                                                <p>복사</p>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="chatbot-input-wrapper">
                        <div className="chatbot-input-container">
                            <textarea
                                ref={textareaRef}
                                rows={1}
                                value={input}
                                placeholder="무엇이든 물어보세요"
                                onChange={(e) => {
                                    setInput(e.target.value);
                                    resizeTextarea();
                                }}
                                onKeyDown={handleKeyDown}
                            />

                            <div className="chatbot-input-actions">
                                <button className="attach-btn" type="button">
                                    <img src="/image/common/chat_file_btn.png" alt='' />
                                </button>

                                <button
                                    className="send-btn"
                                    onClick={sendStreamingMessage}
                                    disabled={!input.trim()}
                                >
                                    <img src="/image/common/chat_send_btn_arrow.png" alt='' />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </Popup>
        </>
    );
};

export default Chatbot;

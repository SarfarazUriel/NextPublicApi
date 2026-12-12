'use client';

//React & Next.js
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

//Components
import { widgetMetaData } from '@/app/(Menu)/MAIN/Widget';

export default function WidgetPopup({ layout, onAction }) {
    const { t: glossary } = useTranslation("GLOSSARY");

    const [selectedWidgetKey, setSelectedWidgetKey] = useState([]);

    const actionButtons = [
        { key: 'add', text: glossary('WIDGET_ADD'), className: 'add' },
        // { key: 'save', text: glossary('WIDGET_SAVE'), className: 'save' },
    ];

    //위젯 선택/해제
    const handleWidgetSelect = (key) => {
        setSelectedWidgetKey(prevKeys => {
            const isSelected = prevKeys.includes(key);

            if (isSelected) {
                return prevKeys.filter(key => key != key);
            }
            else {
                return [...prevKeys, key];
            }
        });
    };

    const makeArray = (arr) => {
        const arrayList = [];
        for (let i = 0; i < arr.length; i += 5) {
            arrayList.push(arr.slice(i, i + 5));
        }

        return arrayList;
    };

    const makeWidgetGroups = makeArray(widgetMetaData);

    //위젯 항목 렌더링
    const renderWidgetItems = (list) => {
        return list.map((widget) => {
            const isSelected = selectedWidgetKey.includes(widget.key);

            const isDisabled = Object.values(layout).some(arr => Array.isArray(arr) && arr.some(item => item.i == widget.key));

            const wgconClassName = `wgcon ${isDisabled ? 'img-disabled' : isSelected ? 'on' : ''}`;

            return (
                <div className='wrap' key={widget.key}>
                    <div className={wgconClassName} onClick={() => !isDisabled && handleWidgetSelect(widget.key)}>
                        <img
                            src={widget.image}
                            alt={widget.key}
                        />
                    </div>

                    <p>{glossary(widget.key)}</p>
                </div>
            );
        });
    };

    return (
        <div className='widget_list'>
            {makeWidgetGroups.map((widgetGroup, index) => (
                <div
                    key={index}
                    className='widget-spec'
                    style={index > 0 ? { paddingTop: '30px' } : {}}
                >
                    {renderWidgetItems(widgetGroup)}
                </div>
            ))}

            <div className='widget-btn'>
                {actionButtons.map(({ key, text, className }) => (
                    <button
                        key={key}
                        className={className}
                        onClick={() => onAction(key, selectedWidgetKey)}
                    >
                        {text}
                    </button>
                ))}
            </div>
        </div>
    );
}
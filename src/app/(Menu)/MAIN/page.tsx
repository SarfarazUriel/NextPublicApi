//**********************************
// Page        : 메인화면
// Creator     : Choi Sung il
//**********************************

'use client';

//React & Next.js
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

//React grid Layout
import { Responsive, WidthProvider } from 'react-grid-layout';

//React grid Layout css
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

//Components
import { Loading } from '@/app/Common';
import QuickMenu from '@/app/(Menu)/MAIN/QuickMenu/page';
import WidgetPopup from '@/app/(Menu)/MAIN/WidgetPopup/page';
import WidgetWrapper from '@/app/Common/DashBoard/WidgetWrapper';
import * as Widgets from '@/app/(Menu)/MAIN/Widget';
import { widgetMetaData } from '@/app/(Menu)/MAIN/Widget';
import { SXPopup } from '@/components';

//Utils
import { showToast, postApi } from '@/utils';

const ResponsiveReactGridLayout = WidthProvider(Responsive);

const widgetComponents = {
    'ExampleChart1': Widgets.ExampleChart1,
    'ExampleChart2': Widgets.ExampleChart2,
    'ExampleChart3': Widgets.ExampleChart3,
    'ExampleChart4': Widgets.ExampleChart4,
    'ExampleChart5': Widgets.ExampleChart5,
    'ExampleChart6': Widgets.ExampleChart6,
    'ExampleChart7': Widgets.ExampleChart7,
};

export default function MainPage() {
    const { t: glossary } = useTranslation("GLOSSARY");
    const { t: message } = useTranslation("MESSAGE");

    const [currentScale, setCurrentScale] = useState('lg');
    const [layouts, setLayouts] = useState({});
    const [loading, setLoading] = useState(false);

    const [isEditable, setIsEditable] = useState(true);
    const [showPopup, setShowPopup] = useState(false);

    //대시보드 레이아웃정보 최초 호출 
    useEffect(() => {
        setLoading(false);

        getDashBoard();
    }, []);

    //대시보드 레이아웃 정보 호출
    const getDashBoard = async () => {
        try {
            const response = await postApi('/api/ZMSERVICE_DASHBOARD', {});

            if (response.ErrorCode == 0) {
                const initLayout = {};

                response.outds1.forEach(item => {
                    const scale = item.SCALE;

                    //배열 초기화
                    if (!initLayout[scale]) {
                        initLayout[scale] = [];
                    }

                    //레이아웃 정보 추가
                    initLayout[scale].push({
                        i: item.WIDGETCD,
                        x: item.INIT_X,
                        y: item.INIT_Y,
                        w: item.INIT_W,
                        h: item.INIT_H,
                        minW: item.MIN_W || undefined,
                        maxW: item.MAX_W || undefined,
                        minH: item.MIN_H || undefined,
                        maxH: item.MAX_H || undefined,
                        isResizable: item.RESIZE_YN === 'Y'
                    });
                });

                setLayouts(initLayout);
                setIsEditable(false);
            } else {
                console.error(response.ErrorMsg);
            }
        } catch (error) {
            console.error('API 요청 중 오류 발생:', error);
        } finally {
            setLoading(true);
        }
    };

    //대쉬보드 레이아웃 변경 이벤트
    const onLayoutChange = (layout, allLayouts) => {
        setLayouts({ ...allLayouts });
    };

    //대쉬보드 각 컴포넌트 생성
    const generateDOM = () => {
        const currentLayout = layouts[currentScale];
        if (!currentLayout || currentLayout.length === 0) return null;

        return currentLayout.map((item) => {
            const WidgetComponent = widgetComponents[item.i];
            if (!WidgetComponent) return null;

            return (
                <div className="tile-container" key={item.i}>
                    <WidgetWrapper isEditable={isEditable} onClose={() => deleteDashBoard(item.i)}>
                        <WidgetComponent />
                    </WidgetWrapper>
                </div>
            );
        });
    };

    //대쉬보드 레이아웃 저장
    const saveDashBoard = async () => {
        try {
            const dataToSave = [];

            for (const scale in layouts) {
                const layoutItems = layouts[scale];

                layoutItems.forEach(item => {
                    const meta = widgetMetaData.find(w => w.key == item.i);

                    dataToSave.push({
                        WIDGETCD: item.i,
                        SCALE: scale,
                        INIT_X: item.x,
                        INIT_Y: item.y,
                        INIT_W: item.w,
                        INIT_H: item.h,
                        MIN_W: 0,
                        MAX_W: 0,
                        MIN_H: 0,
                        MAX_H: 0,
                        RESIZE_YN: meta?.isResizable ? 'Y' : 'N'
                    });
                });
            }

            const response = await postApi('/api/ZMSERVICE_PUT_DASHBOARD', {
                JSON_DATA: JSON.stringify(dataToSave)
            });

            if (response.ErrorCode == 0) {
                showToast(message(response.ErrorMsg), 'success', 3000);
            } else {
                showToast(response.ErrorMsg, 'error', 3000);
            }
        }
        catch (ex) {
            showToast(message('ERROR') + `: ${ex}`, "error", 3000);
        }
        finally {
            setIsEditable(false);

            getDashBoard();
        }
    };

    //대쉬보드 레이아웃 추가
    const addDashBoard = async (selectedWidgetKey) => {
        try {
            for (const scale in layouts) {
                const currentLayout = layouts[scale] || [];

                const currentMaxBottom = currentLayout.reduce((max, it) => {
                    const y = Number(it.y) || 0;
                    const h = Number(it.h) || 0;
                    return Math.max(max, y + h);
                }, -1);

                let nextY = currentMaxBottom + 1;

                selectedWidgetKey.forEach(selKey => {
                    const meta = widgetMetaData.find(w => w.key == selKey);
                    if (!meta) return;

                    //레이아웃 정보 추가
                    currentLayout.push({
                        i: meta.key,
                        x: 0,
                        y: nextY,
                        w: meta.initW,
                        h: meta.initH,
                        minW: 0,
                        maxW: 0,
                        minH: 0,
                        maxH: 0,
                        isResizable: meta.isResizable
                    });

                    nextY += meta.initH;
                });
            }

            setLayouts(layouts);
        }
        catch (ex) {
            showToast(message('ERROR') + `: ${ex}`, "error", 3000);
        }
        finally {
            setShowPopup(false)
        }
    };

    const deleteDashBoard = (key) => {
        setLayouts(prevLayouts => {
            const updatedLayouts = {};

            for (const scale in prevLayouts) {
                updatedLayouts[scale] = prevLayouts[scale].filter(item => item.i !== key);
            }

            return updatedLayouts;
        });
    };

    //대쉬보드 quickMenu 클릭 이벤트
    const handleQuickMenuAction = (action) => {
        if (action == 'save') {
            saveDashBoard();
        }
        else if (action == 'add') {
            setShowPopup(true)
        }
        else if (action == 'edit') {
            setIsEditable(true);
        }
        else if (action == 'cancel') {
            setIsEditable(false);

            getDashBoard();
        }
    };

    //대쉬보드 WidgetPopup 버튼 이벤트
    const handleWidgetPopupAction = (action, selectedWidgetKey) => {
        if (action == 'add') {
            addDashBoard(selectedWidgetKey);
        }
    };

    return (
        <Loading loading={!loading}>
            <div className="main widget_popup">
                <ResponsiveReactGridLayout
                    layouts={layouts}
                    onLayoutChange={onLayoutChange}
                    isDraggable={isEditable}
                    draggableHandle=".draggable"
                    isDroppable={isEditable}
                    isResizable={isEditable}
                    breakpoints={{ lg: 1200, md: 1000, sm: 768, xs: 400 }}
                    cols={{ lg: 12, md: 10, sm: 6, xs: 2 }}
                    rowHeight={100}
                >
                    {generateDOM()}
                </ResponsiveReactGridLayout>

                <QuickMenu isEditable={isEditable} onAction={handleQuickMenuAction} />
            </div>

            {/* 상세화면 팝업 */}
            {showPopup && (
                <SXPopup
                    title={glossary("WIDGET_EDIT")}
                    width={670}
                    height={435}
                    visible={showPopup}
                    onHiding={() => setShowPopup(false)}
                >
                    <WidgetPopup layout={layouts} onAction={handleWidgetPopupAction} />
                </SXPopup>
            )}
        </Loading>
    );
};
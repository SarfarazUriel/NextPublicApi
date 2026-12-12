'use client';

// React & Next.js
import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

//Zustand store
import { useTabStore } from '@/store/tabStore';

//Components
import MainPage from '@/app/(Menu)/MAIN/page';
import TabItem from './TabItem';

export default function TabList() {
    const { tabs, setTabs, activeIndex, removeTab, setActiveIndex } = useTabStore();
    const tabListRef = useRef(null);
    const tabRefs = useRef([]);
    const [showScroll, setShowScroll] = useState(false);

    const { i18n } = useTranslation();
    const { t: glossary } = useTranslation("GLOSSARY");

    //스크롤 버튼 표시 여부 체크
    useEffect(() => {
        const checkScroll = () => {
            if (tabListRef.current) {
                setShowScroll(tabListRef.current.scrollWidth > tabListRef.current.clientWidth);
            }
        };

        checkScroll();
        window.addEventListener('resize', checkScroll);

        return () => window.removeEventListener('resize', checkScroll);
    }, [tabs]);

    //메인 대시보드 추가 
    useEffect(() => {
        const dashboardTab = {
            label: "DashBoard",
            id: "DashBoard",
            path: "/(Menu)/Main",
            content: MainPage,
            version: "dashboard",
        };

        const hasDashboard = tabs.some(tab => tab.id === dashboardTab.id);

        if (!hasDashboard) {
            setTabs([dashboardTab, ...tabs]);
        }
    }, [tabs, setTabs]);

    useEffect(() => {
        setActiveIndex(activeIndex);
    }, [i18n.language]);

    // 탭이 스크롤영역을 넘어갈때 해당 탭에 포커스 주기
    const changeTab = (el) => {
        const container = tabListRef.current;
        if (!container || !el) return;

        const viewRight = container.parentElement.clientWidth;
        if (el.offsetLeft + 100 > viewRight)
            container.scrollTo({ left: el.offsetLeft - 30, behavior: 'smooth' });
        else
            container.scrollTo({ left: -30, behavior: 'smooth' });
    };

    //스크롤 함수
    const scroll = (direction) => {
        const container = tabListRef.current;
        if (!container) return;

        const children = Array.from(container.children) as HTMLElement[];
        const currentScroll = container.scrollLeft;
        const viewRight = container.parentElement.clientWidth;

        if (direction === "right") {
            const rightChild = children.find(child => child.offsetLeft > viewRight - 100 + currentScroll + 1);

            if (rightChild) {
                container.scrollTo({ left: currentScroll + 30 + rightChild.offsetWidth, behavior: 'smooth' });
            }
        } else {
            const prevChildren = children.filter(child => child.offsetLeft < currentScroll - 1);
            const prevChild = prevChildren[prevChildren.length - 1];
            if (prevChild) {
                container.scrollTo({ left: prevChild.offsetLeft - 30, behavior: 'smooth' });
            }
        }
    };

    //탭 우클릭 이벤트 
    const handleContextMenuAction = useCallback((action, targetId) => {
        //현재 탭 닫기
        if (action == 'closeCurrent') {
            const targetTab = tabs.find(tab => tab.id == targetId);
            if (targetTab) {
                removeTab(targetTab.id);
            }
        }
        //전체 탭 닫기
        else if (action == 'closeAll') {
            setTabs(tabs.filter(tab => tab.id == 'DashBoard'));
            setActiveIndex(0);
        }
    }, [tabs, removeTab, setTabs, setActiveIndex]);

    return (
        <>
            <div className='tab-container'>
                {showScroll && (
                    <button className="scroll-btn left" onClick={() => scroll('left')}>
                        <img src="image/common/tab_btn_left.png" alt="" />
                    </button>
                )}

                <div className="tab-list" ref={tabListRef}>
                    {tabs.map((tab, idx) => (
                        <TabItem
                            key={tab.id}
                            id={tab.id}
                            label={glossary(tab.id)}
                            onClose={() => removeTab(tab.id)}
                            isActive={activeIndex === idx}
                            onClick={() => setActiveIndex(idx)}
                            onChange={changeTab}
                            onContextMenuAction={handleContextMenuAction}
                        />
                    ))}
                </div>

                {showScroll && (
                    <button className="scroll-btn right" onClick={() => scroll('right')}>
                        <img src="image/common/tab_btn_right.png" alt="" />
                    </button>
                )}
            </div>
        </>
    );
}

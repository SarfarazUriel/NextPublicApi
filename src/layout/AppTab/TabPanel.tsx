import React from 'react';

import { useTabStore } from '@/store/tabStore';

import { TabContent } from './TabContent';

export default function TabPanel() {
    const { tabs, activeIndex } = useTabStore();

    return (
        <div className="tab-panel">
            {tabs.map((tab, idx) =>
                tab.content ? (
                    <div
                        key={tab.id}
                        style={{ display: activeIndex === idx ? 'block' : 'none', height: '100%' }}
                    >
                        <TabContent data={tab} index={idx} />
                    </div>
                ) : null
            )}
        </div>
    );
}

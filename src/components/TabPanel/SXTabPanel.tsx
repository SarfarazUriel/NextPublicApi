//**********************************
// Page        : Custom TabPanel 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React, { useCallback } from 'react';

//DevExtreme
import { TabPanel } from 'devextreme-react/tab-panel';

//Types
import { SXTabPanelProps } from '@/components/TabPanel/SXTabPanel.d';

const SXTabPanel = (props: SXTabPanelProps) => {
    const { name, className, read, dataSource, onSelectionChanged, selectedIndex, ...rest } = props;

    //탭이 변경될 때 부모 컴포넌트로 이벤트를 전달
    const handleSelectionChanged = useCallback((e: any) => {
        if (onSelectionChanged) {
            onSelectionChanged(e.addedItems[0].key);
        }
    }, [onSelectionChanged]);

    return (
        <TabPanel
            dataSource={dataSource}
            selectedIndex={selectedIndex}
            onSelectionChanged={handleSelectionChanged}
            height={'99%'}

            deferRendering={false}

            animationEnabled={false}
            swipeEnabled={false}
            loop={false}

            itemTitleRender={(item) => <span>{item.title}</span>}
            itemRender={(itemData: any) => {
                if (itemData.render) {
                    return (
                        <div className="tab-component">
                            {itemData.render()}
                        </div>
                    );
                }
                else {
                    return (
                        <div className="tab-component">
                            {itemData.component}
                        </div>
                    );
                }
            }}
        />
    );
};

export default SXTabPanel;
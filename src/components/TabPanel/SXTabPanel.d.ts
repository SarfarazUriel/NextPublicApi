import TabPanel, { TabPanelTypes } from 'devextreme-react/tab-panel';

export type SXTabPanelProps = React.ComponentProps<typeof TabPanel> & {
    name?: string,
    className?: string,
    read?: 'Y' | 'N' | null;

    dataSource: SXTabPanelItem[];
    onSelectionChanged?: (key: string | number) => void;
    selectedIndex?: number;
}

export interface SXTabPanelItem {
    key: string | number;
    title: string;
    component?: React.ReactNode;
    render?: () => React.ReactNode;
}
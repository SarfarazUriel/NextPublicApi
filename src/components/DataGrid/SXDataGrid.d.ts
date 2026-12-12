import DataGrid from 'devextreme-react/data-grid';

export type SXDataGridProps = React.ComponentProps<typeof DataGrid> & {
    menu_id: string;
    grid_id: number;
    gridInfo: any[];
    columnInfo: any[];
    columnJson: any[];
    menuInfo: any[];
    dataSource: any[];
    typeInfo?: any[];

    fixedHeight?: number | string;
    fixedBottomHeight?: number | string;
}
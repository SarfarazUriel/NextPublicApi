import TreeList from 'devextreme-react/tree-list';

export type SXTreeListProps = React.ComponentProps<typeof TreeList> & {
    menu_id: string;
    grid_id: number;
    gridInfo: any[];
    columnInfo: any[];
    columnJson: any[];
    menuInfo?: any[];
    dataSource: any[];
    typeInfo?: any[];

    keyExpr: string;
    parentIdExpr: string;

    fixedHeight?: number | string;
    fixedBottomHeight?: number | string;
}
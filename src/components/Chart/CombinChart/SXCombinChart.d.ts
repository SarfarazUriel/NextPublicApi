import { Chart } from 'devextreme-react';

export type SXCombinChartProps = React.ComponentProps<typeof Chart> & {
    id?: string,
    title?: string,
    palette:ColorPalette,
    axisList?: any[],
    dataSource?: any[],
    series?: any[],
    constantLineList?: any[],
    showCrosshair : boolean,
    showLabel : boolean,
    showTooltip : boolean,
    showLegend : boolean,
    useExport : boolean,
}

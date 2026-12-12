import { Chart } from 'devextreme-react';
import { BarChartType } from './BarChartType';

export type SXBarChartProps = React.ComponentProps<typeof Chart> & {
    id?: string,
    title?: string,
    palette:ColorPalette,
    dataSource?: any[],
    series?: any[],
    type:BarChartType,
    showCrosshair : boolean,
    showLabel : boolean,
    showTooltip : boolean,
    showLegend : boolean,
    useExport : boolean,
}

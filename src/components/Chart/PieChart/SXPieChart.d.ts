import { PieChart } from 'devextreme-react';
import { PieChartType } from './BarChartType';

export type SXPieChartProps = React.ComponentProps<typeof PieChart> & {
    id?: string,
    title?: string,
    palette:ColorPalette,
    dataSource?: any[],
    series?: any[]
    type:PieChartType,
    showLabel : boolean,
    showTooltip : boolean,
    showLegend : boolean,
    useExport : boolean,
}

import { Chart } from "devextreme-react"


export type SXLineChartProps = React.ComponentProps<typeof Chart> & {
    id?: string,
    title?: string,
    palette:ColorPalette,
    dataSource?: any[],
    series?: any[],
    type:LineChartType,
    pane : any[],
    showCrosshair : boolean,
    showLabel : boolean,
    showTooltip : boolean,
    showLegend : boolean,
    useExport : boolean,
}

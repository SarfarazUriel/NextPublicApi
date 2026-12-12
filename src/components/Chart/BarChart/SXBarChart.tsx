//**********************************
// Page        : Custom CheckBox 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//DevExtreme
import { Chart, CommonSeriesSettings, Crosshair, Export, Format, Label, Legend, Series, Tooltip } from 'devextreme-react/chart';

//Types
import { SXBarChartProps } from '@/components/Chart/BarChart/SXBarChart.d'

function customizeTooltip(arg: { argumentText: string; seriesName: string; valueText: string; }) {
    return { text: `${arg.seriesName} : ${arg.valueText}` };
}

const SXBarChart = (props: SXBarChartProps) => {
    const { id, title, palette, dataSource, series, type, showCrosshair, showLabel, showTooltip, showLegend, useExport, ...rest } = props;

    return (
        <Chart
            id={id}
            dataSource={dataSource}
            title={title}
            palette={palette}

            {...rest}
        >
            <CommonSeriesSettings
                argumentField="STR_VAL"
                hoverMode="allArgumentPoints"
                type={type}
                selectionMode="allArgumentPoints"
            >
                <Label visible={showLabel}>
                    <Format type="fixedPoint" precision={0} />
                </Label>
            </CommonSeriesSettings>

            {series.map((col: any) => {
                return (
                    <Series
                        key={col.VAL_FIELD}
                        valueField={col.VAL_FIELD}
                        argumentField={col.ARG_FIELD}
                        name={col.NAME}
                    />
                )
            })}

            <Crosshair enabled={showCrosshair} />
            <Tooltip
                enabled={showTooltip} customizeTooltip={customizeTooltip}
            />
            <Legend visible={showLegend}></Legend>
            <Export enabled={useExport} />
        </Chart>
    );
}

export default SXBarChart;

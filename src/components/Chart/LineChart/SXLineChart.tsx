//**********************************
// Page        : Custom CheckBox 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//Types
import { SXLineChartProps } from '@/components/Chart/LineChart/SXLineChart.d'
import { Chart, CommonSeriesSettings, Export, Format, Label, Legend, Series, Tooltip, Connector, Pane, Crosshair, HorizontalLine } from 'devextreme-react/chart';

function customizeTooltip(arg: { argumentText: string; seriesName: string; valueText: string; }) {
    return { text: `${arg.argumentText}<br>${arg.seriesName}: ${arg.valueText}B` };
}

const SXLineChart = (props: SXLineChartProps) => {
    const { id, title, palette, dataSource, series, type, pane, showCrosshair, showLabel, showTooltip, showLegend, useExport,
        ...rest } = props;

    return (
        <Chart
            id={id}
            dataSource={dataSource}
            title={title}
            palette={palette}

            {...rest}
        >
            <CommonSeriesSettings
                argumentField="state"
                type={type}
            >
                <Label visible={true}>
                    <Format type="fixedPoint" precision={0} />
                </Label>
            </CommonSeriesSettings>

            {pane
                .map((col: any, index) => {
                    return (
                        <Pane key={index}
                            name={col.pane}
                        >
                        </Pane>
                    )
                }
                )
            }

            {series
                .map((col: any) => {
                    return (
                        <Series
                            key={col.VAL_FIELD}
                            valueField={col.VAL_FIELD}
                            argumentField={col.ARG_FIELD}
                            name={col.NAME}

                            pane={col.PANE}
                        >
                            <Label visible={showLabel}
                                format="fixedPoint"
                            >
                                <Connector visible={true}></Connector>
                            </Label>
                        </Series>
                    )
                }
                )
            }

            <Crosshair enabled={showCrosshair} />

            <Tooltip
                enabled={showTooltip} customizeTooltip={customizeTooltip}
            />
            <Legend visible={showLegend}></Legend>
            <Export enabled={useExport} />
        </Chart>
    );
}

export default SXLineChart;

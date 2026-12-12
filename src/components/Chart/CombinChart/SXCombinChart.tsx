//**********************************
// Page        : Custom CheckBox 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//Types
import { SXCombinChartProps } from '@/components/Chart/CombinChart/SXCombinChart.d'
import { Chart, CommonSeriesSettings, ConstantLine, Crosshair, Export, Format, Label, Legend, Series, Tooltip, ValueAxis } from 'devextreme-react/chart';

const SXCombinChart = (props: SXCombinChartProps) => {
    const { id, title, palette, dataSource, axisList, series, constantLineList, showCrosshair, showLabel, showTooltip, showLegend, useExport, ...rest } = props;

    const url = (key: boolean) => {
        if (key) {
            return (
                <div>
                    {constantLineList
                        .map((col: any) => {
                            return (
                                <ConstantLine
                                    key={col.VALUE}
                                    value={col.VALUE}
                                    width={col.WIDTH}
                                    color={col.COLOR}//"#fc3535"
                                    dashStyle="dash"

                                >
                                </ConstantLine>
                            )
                        }
                        )}
                </div>

            )
        }

    }

    return (
        <Chart
            id={id}
            dataSource={dataSource}
            title={title}
            palette={palette}

            {...rest}
        >
            <CommonSeriesSettings argumentField="complaint" >
                <Label visible={showLabel}>
                    <Format type="fixedPoint" precision={0} />
                </Label>
            </CommonSeriesSettings>

            {axisList
                .map((col: any) => {
                    return (
                        <ValueAxis
                            key={col.NAME}
                            name={col.NAME}
                            position={col.POSITION}
                            tickInterval={col.INTERVAL}
                        >
                            {
                                url(col.SHOWLINE)
                            }
                        </ValueAxis>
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
                            type={col.TYPE}
                            axis={col.AXIS}
                            color={col.COLOR}
                        >
                        </Series>
                    )
                }
                )
            }

            <Crosshair enabled={showCrosshair} />
            <Tooltip
                enabled={showTooltip}
            />
            <Legend visible={showLegend}></Legend>
            <Export enabled={useExport} />
        </Chart>
    );
}

export default SXCombinChart;

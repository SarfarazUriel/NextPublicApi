//**********************************
// Page        : Custom CheckBox 
// Creator     : Choi Sung il
//**********************************

//React & Next.js
import React from 'react';

//Types
import { SXPieChartProps } from '@/components/Chart/PieChart/SXPieChart.d'
import { PieChart, CommonSeriesSettings, Export, Format, Label, Legend, Series, Tooltip, Connector } from 'devextreme-react/pie-chart';

const customizeLabel = (e) => `${e.argumentText} ${e.seriesName} : ${e.valueText}`;

function customizeTooltip(arg: { argumentText: string; seriesName: string; valueText: string; }) {
  return { text: `${arg.argumentText} : ${arg.valueText}` }; /*<br>${arg.seriesName}:*/
}

const SXPieChart = (props: SXPieChartProps) => {
    const { id, title, palette, dataSource, series, showLabel, showTooltip, showLegend, useExport,
            ...rest } = props;

    return (
        <PieChart
            id={id}
            dataSource={dataSource}
            title={title}
            palette={palette}
            resolveLabelOverlapping='shift'
            {...rest}
        >
            <CommonSeriesSettings
                argumentField="STR_VAL"                
            >
                <Label visible={showLabel}
                       format="fixedPoint"
                       position='outside'
                       customizeText={customizeLabel}
                       >
                       <Connector visible={true}></Connector>
                </Label>
            </CommonSeriesSettings>

            {series
                .map((col:any) => {
                    return (
                            <Series 
                                key={col.VAL_FIELD}
                                valueField={col.VAL_FIELD}
                                argumentField={col.ARG_FIELD}
                                name={col.NAME}
                            >
                                
                            </Series>     
                        ) 
                    }
                )
            }

            <Tooltip
                enabled={showTooltip}  customizeTooltip={customizeTooltip}
            />
            <Legend visible={showLegend}></Legend>
            <Export enabled={useExport} />
        </PieChart>
    );
}

export default SXPieChart;

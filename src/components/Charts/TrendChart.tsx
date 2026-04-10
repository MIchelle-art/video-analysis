import React from 'react';
import ReactECharts from 'echarts-for-react';

interface TrendChartProps {
  title: string;
  data: number[];
  xAxis: string[];
}

const TrendChart: React.FC<TrendChartProps> = ({ title, data, xAxis }) => {
  const option = {
    title: {
      text: title,
      textStyle: {
        fontSize: 14,
        fontWeight: 'normal',
        color: '#666'
      }
    },
    tooltip: {
      trigger: 'axis'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: xAxis,
      axisLine: {
        lineStyle: {
          color: '#eee'
        }
      },
      axisLabel: {
        color: '#999'
      }
    },
    yAxis: {
      type: 'value',
      splitLine: {
        lineStyle: {
          color: '#f5f5f5'
        }
      },
      axisLabel: {
        color: '#999'
      }
    },
    series: [
      {
        name: '播放量',
        type: 'line',
        smooth: true,
        data: data,
        itemStyle: {
          color: '#FF6B35'
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: 'rgba(255, 107, 53, 0.3)'
              },
              {
                offset: 1,
                color: 'rgba(255, 107, 53, 0.05)'
              }
            ]
          }
        }
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: '300px', width: '100%' }} />;
};

export default TrendChart;
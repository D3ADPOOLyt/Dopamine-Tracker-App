import React from 'react';
import {View} from 'react-native';
import Svg, {Path, Line} from 'react-native-svg';
import * as d3Shape from 'd3-shape';
import {ChartDataPoint} from '../utils/chartData';
import {theme} from '../constants/theme';

interface TrendChartProps {
  width: number;
  height: number;
  goal: ChartDataPoint[];
  current: ChartDataPoint[];
}

const X_MIN = 0;
const X_MAX = 24;
const Y_MIN = 0;
const Y_MAX = 100;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export const TrendChart: React.FC<TrendChartProps> = ({
  width,
  height,
  goal,
  current,
}) => {
  const inset = {top: 20, bottom: 20, left: 10, right: 10};
  const innerWidth = width - inset.left - inset.right;
  const innerHeight = height - inset.top - inset.bottom;

  const scaleX = (x: number) =>
    inset.left + ((clamp(x, X_MIN, X_MAX) - X_MIN) / (X_MAX - X_MIN)) * innerWidth;
  const scaleY = (y: number) =>
    inset.top + (1 - (clamp(y, Y_MIN, Y_MAX) - Y_MIN) / (Y_MAX - Y_MIN)) * innerHeight;

  const linePath = (points: ChartDataPoint[], color: string) => {
    if (points.length === 0) {
      return '';
    }
    const generator = d3Shape
      .line<ChartDataPoint>()
      .x(d => scaleX(d.x))
      .y(d => scaleY(d.y))
      .curve(d3Shape.curveMonotoneX);
    return generator(points) || '';
  };

  // Grid lines (3 horizontals)
  const gridY = [Y_MAX, (Y_MAX - Y_MIN) / 2, Y_MIN];

  return (
    <View style={{height, width}}>
      <Svg width={width} height={height}>
        {gridY.map((gy, idx) => (
          <Line
            key={idx}
            x1={inset.left}
            x2={width - inset.right}
            y1={scaleY(gy)}
            y2={scaleY(gy)}
            stroke={theme.colors.gridLine}
            strokeWidth={1}
          />
        ))}

        {/* Goal line */}
        <Path d={linePath(goal, theme.colors.goal)} stroke={theme.colors.goal} strokeWidth={3} fill="none" />

        {/* Current day line */}
        <Path d={linePath(current, theme.colors.primary)} stroke={theme.colors.primary} strokeWidth={3} fill="none" />
      </Svg>
    </View>
  );
};

export default TrendChart;



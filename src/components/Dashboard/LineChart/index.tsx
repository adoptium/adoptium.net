"use client";

import React from "react";
import * as Highcharts from "highcharts";
import { Chart, type ChartOptions } from "@highcharts/react";

if (!Highcharts.AST.allowedAttributes.includes("rel")) {
  Highcharts.AST.allowedAttributes.push("rel");
}

export interface LineChartProps {
  series?: Highcharts.SeriesOptionsType[];
  categories?: string[];
  name?: string;
}

const LineChart: React.FC<LineChartProps> = ({ series, categories, name }) => {
  if (!series) return null;

  const options: Highcharts.Options = {
    chart: {
      type: "line",
      backgroundColor: "transparent",
      style: { fontFamily: "inherit" },
      // Let visitors drag a region on the x axis to zoom into it, then
      // pan inside the zoomed range until the reset button is used.
      zoomType: "x",
      panning: { enabled: true, type: "x" },
    },
    resetZoomButton: {
      theme: {
        fill: "#2c225a",
        stroke: "#6ba4e7",
        style: { color: "#fff", fontWeight: "bold" },
        states: { hover: { fill: "#6ba4e7", style: { color: "#fff" } } },
      },
    },
    title: {
      text: name,
      style: { color: "#fff", fontWeight: "bold", fontSize: "1.25rem" },
    },
    subtitle: {
      text: 'Data is from: <a href="https://api.adoptium.net/v3/stats/downloads/tracking" target="_blank" rel="noopener noreferrer" style="color:#fff;text-decoration:underline;">api.adoptium.net/v3/stats/downloads/tracking</a>',
      useHTML: true,
      style: { color: "#bdbdbd" },
    },
    xAxis: {
      categories,
      crosshair: true,
      labels: {
        style: { color: "#fff", fontWeight: "bold", fontSize: "1rem" },
      },
      lineColor: "rgba(255,255,255,0.2)",
      tickColor: "rgba(255,255,255,0.2)",
    },
    yAxis: {
      title: {
        text: "Downloads",
        style: { color: "#fff", fontWeight: "bold", fontSize: "1rem" },
      },
      labels: {
        style: { color: "#fff", fontWeight: "bold", fontSize: "1rem" },
      },
      gridLineColor: "rgba(255,255,255,0.1)",
    },
    // Style the legend so the (already click-to-toggle) series names are
    // readable on the dark background instead of using default dark text.
    legend: {
      enabled: series.length > 1,
      itemStyle: { color: "#fff", fontWeight: "bold" },
      itemHoverStyle: { color: "#6ba4e7" },
    },
    accessibility: { enabled: false },
    tooltip: {
      headerFormat: '<span style="font-size:10px">{point.key}</span><table>',
      footerFormat: "</table>",
      shared: true,
      useHTML: true,
      backgroundColor: "#2c225a",
      borderColor: "#6ba4e7",
      style: { color: "#fff", fontWeight: "bold" },
    },
    plotOptions: {
      line: {
        dataLabels: {
          enabled: true,
          style: { color: "#fff", fontWeight: "bold", textOutline: "none" },
        },
        marker: {
          enabled: true,
          fillColor: "#fff",
          lineColor: "#6ba4e7",
        },
      },
    },
    series,
  };

  return (
    <div className="chart">
      <Chart options={options as unknown as ChartOptions} />
    </div>
  );
};

export default LineChart;

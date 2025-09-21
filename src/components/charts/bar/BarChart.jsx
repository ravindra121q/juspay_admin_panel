import React from "react";
import Chart from "react-apexcharts";

export const BarChartOne = () => {
  const options = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      zoom: { enabled: false },
      background: "transparent",
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "40%",
        borderRadius: 4,
      },
    },
    dataLabels: { enabled: false },
    stroke: { show: false },
    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
      labels: { style: { colors: "#6b7280", fontSize: "12px" } },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        formatter: (val) => `$${val}`,
        style: { colors: "#6b7280", fontSize: "12px" },
      },
    },
    grid: { borderColor: "#e5e7eb", strokeDashArray: 4 },
    tooltip: {
      enabled: true,
      theme: "light",
      style: { fontSize: "12px" },
      y: {
        formatter: (val) => `$${val.toFixed(2)}`,
        title: { formatter: () => "Profit" },
      },
    },

    // ✅ use pattern fill
    fill: {
      type: "pattern",
      pattern: {
        style: ["slantedLines"], // built-in diagonal stripes
        width: 6,
        height: 6,
        strokeWidth: 2,
      },
      colors: ["#3b82f6"], // base color
    },

    legend: { show: false },
  };

  const series = [
    {
      name: "Profit",
      data: [200, 400, 150, 250, 500, 720, 650, 900, 850, 600, 450, 700],
    },
  ];

  return (
    <div className="w-full">
      <Chart options={options} series={series} type="bar" height={300} />
    </div>
  );
};

export default BarChartOne;

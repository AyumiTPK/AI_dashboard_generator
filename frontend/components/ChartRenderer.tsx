"use client";

import dynamic from "next/dynamic";

const Plot = dynamic(
  () => import("react-plotly.js"),
  {
    ssr: false
  }
);

type ChartConfig = {
  type: string;
  x: string[];
  y: string[];
};

export default function ChartRenderer({
  config
}: {
  config: ChartConfig
}) {

  console.log("🔥 ChartRenderer rendered");
  console.log("CONFIG:", config);
  console.log("X:", config.x);
  console.log("Y:", config.y);

  if (config.type === "line") {
    return (
      <Plot
        data={[
          {
            x: config.x,
            y: config.y,
            type: "scatter",
            mode: "lines"
          }
        ]}
        layout={{
          title: "Line chart"
        }}
      />
    );
  }


  if (config.type === "bar") {
    return (
      <Plot
        data={[
          {
            x: config.x,
            y: config.y,
            type: "bar"
          }
        ]}
        layout={{
          title: "Bar chart"
        }}
      />
    );
  }

  return <p>Unknown chart type</p>;
}
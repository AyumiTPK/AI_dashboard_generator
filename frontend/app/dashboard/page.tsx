"use client";

import { useState } from "react";
import ChartRenderer from "@/components/ChartRenderer";

export default function DashboardPage() {

  const [dashboard, setDashboard] = useState<any>(null);

  async function generateDashboard() {

    console.log("BUTTON CLICKED");

    const fileId = localStorage.getItem("file_id");

    console.log("fileId:", fileId);

    const res = await fetch(
      `http://127.0.0.1:8000/generate-dashboard/${fileId}`
    );

    const data = await res.json();

    console.log("dashboard:", data);

    setDashboard(data);
  }

  return (
    <main style={{ padding: "20px" }}>

      <h1>Dashboard</h1>

      <button onClick={generateDashboard}>
        Generate Dashboard
      </button>

      <div style={{ marginTop: "20px" }}>
        {dashboard?.charts?.map((chart: any, i: number) => (
          <ChartRenderer key={i} config={chart} />
        ))}
      </div>

    </main>
  );
}
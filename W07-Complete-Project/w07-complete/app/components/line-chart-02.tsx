"use client";

import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  type ChartData,
  type ChartOptions
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface OpeningRow {
  yr: number;
  avg_opening: number;
  max_opening: number;
  min_opening: number;
  overall_avg: number | null;
}

const options: ChartOptions<"line"> = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: "index", intersect: false },
  plugins: {
    legend: { position: "top" },
    title: {
      display: true,
      text: "Opening Trend Ordered by Release Year",
      color: "#172033",
      font: { size: 18 }
    },
    tooltip: { enabled: true }
  },
  scales: {
    x: {
      title: { display: true, text: "Release Year" }
    },
    y: {
      beginAtZero: true,
      title: { display: true, text: "Opening" }
    }
  }
};

export function LineChart02() {
  const [rows, setRows] = useState<OpeningRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchData() {
      try {
        const response = await fetch("/api/graph03", { cache: "no-store" });
        if (!response.ok) {
          const body = await response.json().catch(() => null);
          throw new Error(body?.message || "ไม่สามารถเรียกข้อมูลจาก API ได้");
        }
        const result: OpeningRow[] = await response.json();
        if (active) setRows(result);
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchData();
    return () => {
      active = false;
    };
  }, []);

  const data: ChartData<"line"> = {
    labels: rows.map((item) => String(item.yr)),
    datasets: [
      {
        label: "Average Opening",
        data: rows.map((item) => item.avg_opening),
        borderColor: "rgb(37, 99, 235)",
        backgroundColor: "rgba(37, 99, 235, 0.15)",
        tension: 0.25
      },
      {
        label: "Max Opening",
        data: rows.map((item) => item.max_opening),
        borderColor: "rgb(22, 163, 74)",
        backgroundColor: "rgba(22, 163, 74, 0.15)",
        tension: 0.25
      },
      {
        label: "Min Opening",
        data: rows.map((item) => item.min_opening),
        borderColor: "rgb(220, 38, 38)",
        backgroundColor: "rgba(220, 38, 38, 0.15)",
        tension: 0.25
      },
      {
        label: "Overall Average Opening",
        data: rows.map((item) => item.overall_avg),
        borderColor: "rgb(126, 34, 206)",
        backgroundColor: "rgba(126, 34, 206, 0.15)",
        borderDash: [6, 4],
        pointRadius: 0
      }
    ]
  };

  if (loading) return <p className="status">กำลังโหลดข้อมูลกราฟ...</p>;
  if (error) return <p className="error">{error}</p>;
  if (rows.length === 0) {
    return <p className="status">ยังไม่มีข้อมูล กรุณาเพิ่มข้อมูลในตาราง topopening</p>;
  }

  return (
    <div className="chart-wrap">
      <Line data={data} options={options} />
    </div>
  );
}

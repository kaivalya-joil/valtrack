
import { useEffect, useState } from "react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { getMatchHistory } from "../api/stats";

function AnalyticsChart({ title, data, dataKey, suffix = "" }) {
  return (
    <div className="rounded-xl border border-white/5 bg-[#17171f] p-5">
      <h3 className="mb-5 text-lg font-bold text-white">{title}</h3>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid stroke="#ffffff10" strokeDasharray="3 3" />

            <XAxis
              dataKey="match"
              stroke="#777"
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              stroke="#777"
              tickLine={false}
              axisLine={false}
              width={40}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#111116",
                border: "1px solid #333",
                borderRadius: "8px",
                color: "#fff",
              }}
              formatter={(value) => [`${value}${suffix}`, title]}
            />

            <Line
              type="monotone"
              dataKey={dataKey}
              stroke="#ef4444"
              strokeWidth={3}
              dot={{ fill: "#ef4444", strokeWidth: 0, r: 4 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default function PerformanceAnalytics() {
  const [performanceData, setPerformanceData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPerformance() {
      try {
        const response = await getMatchHistory();

        if (response.status !== "success") {
          throw new Error("Unable to load performance data");
        }

        // API returns newest first. Reverse for chronological charts.
        const chronologicalMatches = [...response.matches].reverse();

        let wins = 0;

        const chartData = chronologicalMatches.map((match, index) => {
          if (match.result === "Win") {
            wins++;
          }

          return {
            match: `M${index + 1}`,
            kd: match.deaths > 0
              ? Number((match.kills / match.deaths).toFixed(2))
              : match.kills,
            acs: match.acs,
            winRate: Number(
              ((wins / (index + 1)) * 100).toFixed(2)
            ),
          };
        });

        setPerformanceData(chartData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPerformance();
  }, []);

  if (loading) {
    return (
      <p className="text-gray-400">
        Loading performance analytics...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-red-400">
        Could not load analytics: {error}
      </p>
    );
  }

  if (performanceData.length === 0) {
    return (
      <p className="text-gray-400">
        No performance data available.
      </p>
    );
  }

  return (
    <section className="space-y-5">

      <div>
        <h2 className="text-xl font-bold text-white">
          Performance Analytics
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Track your performance across demo matches
        </p>
      </div>

      <div className="text-xs text-yellow-400">
        DEMO DATA — Charts generated from sample match records
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

        <AnalyticsChart
          title="K/D Ratio"
          data={performanceData}
          dataKey="kd"
        />

        <AnalyticsChart
          title="Average Combat Score"
          data={performanceData}
          dataKey="acs"
        />

        <div className="xl:col-span-2">
          <AnalyticsChart
            title="Cumulative Win Rate"
            data={performanceData}
            dataKey="winRate"
            suffix="%"
          />
        </div>

      </div>
    </section>
  );
}


import { useEffect, useState } from "react";

import { getPlayerStats } from "../api/stats";

import MatchHistory from "../components/MatchHistory";
import AgentShowcase from "../components/AgentShowcase";
import CompetitiveOverview from "../components/CompetitiveOverview";
import PerformanceAnalytics from "../components/PerformanceAnalytics";
import MapPerformance from "../components/MapPerformance";
import WeaponAnalytics from "../components/WeaponAnalytics";
import ProfileSettings from "../components/ProfileSettings";

export default function Dashboard() {
  const [playerStats, setPlayerStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStats() {
      try {
        const response = await getPlayerStats();

        if (response.status !== "success") {
          throw new Error("Unable to load statistics");
        }

        setPlayerStats(response.statistics);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  const overviewStats = [
    ["Matches Played", playerStats?.matches_played],
    ["Win Rate", playerStats ? `${playerStats.win_rate}%` : null],
    ["K/D Ratio", playerStats?.kd_ratio],
    [
      "Headshot %",
      playerStats ? `${playerStats.headshot_percentage}%` : null,
    ],
  ];

  return (
    <div className="p-5 md:p-8 space-y-10">

      <section>
        <h1 className="text-3xl font-bold text-white">
          Welcome Back, Player!
        </h1>

        <p className="text-gray-500 mt-2">
          Here's how your recent games are going.
        </p>
      </section>

      {/* Player data sharing notice */}
      <section className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-5">
        <h2 className="text-sm font-semibold text-blue-400">
          Player Data & Privacy
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-400">
          VALTRACK is designed to help players review and improve
          their gameplay through personal match statistics and
          performance analytics. In the final version, players will
          be required to sign in through Riot Sign On and opt in
          to sharing their data before their personal statistics
          are accessed or displayed.
        </p>
      </section>

      {loading && (
        <p className="text-gray-400">Loading player statistics...</p>
      )}

      {error && (
        <p className="text-red-400">
          Could not load statistics: {error}
        </p>
      )}

      {!loading && !error && playerStats && (
        <>
          <div className="text-xs text-yellow-400">
            DEMO DATA — Sample match statistics
          </div>

          <section className="grid grid-cols-2 xl:grid-cols-4 gap-4">
            {overviewStats.map(([title, value]) => (
              <div
                key={title}
                className="bg-[#17171f] border border-white/5 rounded-xl p-5"
              >
                <p className="text-gray-500 text-sm">{title}</p>

                <h2 className="text-3xl font-bold text-white mt-3">
                  {value}
                </h2>
              </div>
            ))}
          </section>

          <AgentShowcase />

          <CompetitiveOverview playerStats={playerStats} />

          <MatchHistory />

          <PerformanceAnalytics />

          <MapPerformance />

          <WeaponAnalytics />

          <ProfileSettings />
        </>
      )}

    </div>
  );
}

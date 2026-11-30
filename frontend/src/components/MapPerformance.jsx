
import { useEffect, useState } from "react";
import { Map as MapIcon, TrendingUp } from "lucide-react";
import { getMatchHistory } from "../api/stats";

export default function MapPerformance() {
  const [maps, setMaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMapStats() {
      try {
        const response = await getMatchHistory();

        if (response.status !== "success") {
          throw new Error("Unable to load map statistics");
        }

        const mapGroups = {};

        response.matches.forEach((match) => {
          if (!mapGroups[match.map_name]) {
            mapGroups[match.map_name] = {
              name: match.map_name,
              matches: 0,
              wins: 0,
              losses: 0,
              totalKills: 0,
              totalDeaths: 0,
            };
          }

          const map = mapGroups[match.map_name];

          map.matches++;
          map.totalKills += match.kills;
          map.totalDeaths += match.deaths;

          if (match.result === "Win") {
            map.wins++;
          } else {
            map.losses++;
          }
        });

        const calculatedMaps = Object.values(mapGroups)
          .map((map) => ({
            ...map,
            winRate: Number(
              ((map.wins / map.matches) * 100).toFixed(1)
            ),
            kd: map.totalDeaths > 0
              ? (map.totalKills / map.totalDeaths).toFixed(2)
              : map.totalKills.toFixed(2),
          }))
          .sort((a, b) => b.winRate - a.winRate);

        setMaps(calculatedMaps);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMapStats();
  }, []);

  if (loading) {
    return <p className="text-gray-400">Loading map statistics...</p>;
  }

  if (error) {
    return <p className="text-red-400">Could not load maps: {error}</p>;
  }

  const strongestMap = maps.length > 0 ? maps[0] : null;

  return (
    <section className="space-y-5">

      <div>
        <h2 className="text-xl font-bold text-white">
          Map Performance
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Discover your strongest and weakest maps
        </p>
      </div>

      <div className="text-xs text-yellow-400">
        DEMO DATA — Calculated from sample match records
      </div>

      {maps.length === 0 ? (
        <p className="text-gray-400">No map data available.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

          {maps.map((map) => (
            <div
              key={map.name}
              className="rounded-xl border border-white/5 bg-[#17171f] p-5 transition hover:-translate-y-1 hover:border-red-500/30"
            >

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/10 text-red-400">
                    <MapIcon size={20} />
                  </div>

                  <h3 className="text-lg font-bold text-white">
                    {map.name}
                  </h3>

                </div>

                <span className="text-xs text-gray-500">
                  {map.matches} matches
                </span>
              </div>

              <div className="mt-6 flex items-end justify-between">

                <div>
                  <p className="text-xs text-gray-500">Win Rate</p>

                  <p className={`mt-1 text-3xl font-black ${
                    map.winRate >= 55
                      ? "text-green-400"
                      : "text-red-400"
                  }`}>
                    {map.winRate}%
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xs text-gray-500">
                    Average K/D
                  </p>

                  <p className="mt-1 text-xl font-bold text-white">
                    {map.kd}
                  </p>
                </div>

              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-red-500"
                  style={{ width: `${map.winRate}%` }}
                />
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4 text-xs">

                <span className="text-green-400">
                  {map.wins} Wins
                </span>

                <span className="text-red-400">
                  {map.losses} Losses
                </span>

              </div>

            </div>
          ))}

        </div>
      )}

      {strongestMap && (
        <div className="rounded-xl border border-white/5 bg-[#17171f] p-5">

          <div className="flex items-center gap-3">

            <TrendingUp className="text-green-400" size={22} />

            <div>
              <h3 className="font-bold text-white">Map Insight</h3>

              <p className="mt-1 text-sm text-gray-400">
                Your strongest sample map is {strongestMap.name}
                {" "}with a {strongestMap.winRate}% win rate.
              </p>
            </div>

          </div>

        </div>
      )}

    </section>
  );
}

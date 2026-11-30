
import { useEffect, useState } from "react";
import { getMatchHistory } from "../api/stats";

export default function MatchHistory() {
  const [filter, setFilter] = useState("All");
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMatches() {
      try {
        const response = await getMatchHistory();

        if (response.status !== "success") {
          throw new Error("Unable to load match history");
        }

        const formattedMatches = response.matches.map((match) => ({
          ...match,
          result: match.result === "Win" ? "Victory" : "Defeat",
          map: match.map_name,
          date: match.played_at,
        }));

        setMatches(formattedMatches);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMatches();
  }, []);

  const filteredMatches =
    filter === "All"
      ? matches
      : matches.filter((match) => match.result === filter);

  return (
    <section className="space-y-5">

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">
            Match History
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Recent matches • Demo data
          </p>
        </div>

        <div className="flex gap-2">
          {["All", "Victory", "Defeat"].map((option) => (
            <button
              key={option}
              onClick={() => setFilter(option)}
              className={`rounded-lg px-4 py-2 text-sm transition ${
                filter === option
                  ? "bg-red-500 text-white"
                  : "bg-[#17171f] text-gray-400 hover:text-white"
              }`}
            >
              {option === "Victory"
                ? "Wins"
                : option === "Defeat"
                ? "Losses"
                : "All"}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <p className="text-gray-400">Loading match history...</p>
      )}

      {error && (
        <p className="text-red-400">
          Could not load matches: {error}
        </p>
      )}

      {!loading && !error && (
        <div className="overflow-x-auto rounded-xl border border-white/5 bg-[#17171f]">

          <table className="w-full min-w-[850px] text-left">
            <thead className="border-b border-white/5 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="p-4">Result</th>
                <th className="p-4">Map</th>
                <th className="p-4">Agent</th>
                <th className="p-4">K / D / A</th>
                <th className="p-4">ACS</th>
                <th className="p-4">RR</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredMatches.map((match) => (
                <tr
                  key={match.match_id}
                  className="border-b border-white/5 transition hover:bg-white/[0.03]"
                >
                  <td className="p-4">
                    <span
                      className={`rounded-md px-3 py-1 text-xs font-bold ${
                        match.result === "Victory"
                          ? "bg-green-500/10 text-green-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {match.result === "Victory" ? "WIN" : "LOSS"}
                    </span>
                  </td>

                  <td className="p-4 text-sm font-semibold text-white">
                    {match.map}
                  </td>

                  <td className="p-4 text-sm text-gray-300">
                    {match.agent}
                  </td>

                  <td className="p-4 text-sm text-white">
                    {match.kills} / {match.deaths} / {match.assists}
                  </td>

                  <td className="p-4 text-sm text-gray-300">
                    {match.acs}
                  </td>

                  <td className="p-4 text-sm text-gray-500">
                    —
                  </td>

                  <td className="p-4 text-sm text-gray-500">
                    {match.date}
                  </td>
                </tr>
              ))}

              {filteredMatches.length === 0 && (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-gray-500">
                    No matches found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

        </div>
      )}

    </section>
  );
}

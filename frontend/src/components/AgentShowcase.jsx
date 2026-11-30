
import { useEffect, useState } from "react";
import { getValorantContent } from "../api/stats";

const colors = [
  "from-sky-500/30 to-blue-950/20",
  "from-purple-500/30 to-purple-950/20",
  "from-indigo-500/30 to-indigo-950/20",
  "from-pink-500/30 to-pink-950/20",
];

export default function AgentShowcase() {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchAgents() {
      try {
        const data = await getValorantContent();

        if (data.status !== "success") {
          throw new Error("Could not load agents");
        }

        const validAgents = (data.characters || [])
          .filter((agent) => agent.id && agent.name)
          .sort((a, b) => a.name.localeCompare(b.name));

        setAgents(validAgents);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchAgents();
  }, []);

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">
            VALORANT Agents
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Official agent collection from Riot Games
          </p>
        </div>

        <span className="text-sm text-red-400">
          {agents.length} Agents
        </span>
      </div>

      {loading && (
        <p className="text-gray-400">Loading agents...</p>
      )}

      {error && (
        <p className="text-red-400">
          Could not load agents: {error}
        </p>
      )}

      {!loading && !error && agents.length === 0 && (
        <p className="text-gray-400">
          No agents were returned by Riot's API.
        </p>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {agents.map((agent, index) => (
            <div
              key={agent.id}
              className={`relative min-h-[230px] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${
                colors[index % colors.length]
              } bg-[#17171f] p-6 transition duration-300 hover:-translate-y-1 hover:border-red-500/40`}
            >
              <img
                src={`https://media.valorant-api.com/agents/${agent.id}/fullportrait.png`}
                alt={`${agent.name} artwork`}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
                className="absolute right-0 bottom-0 h-[230px] w-[48%] object-contain object-bottom opacity-90 transition duration-500 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-[#17171f] via-[#17171f]/90 to-transparent" />

              <div className="relative z-10 max-w-[65%]">
                <p className="text-xs tracking-[0.25em] text-gray-400">
                  VALORANT AGENT
                </p>

                <h3 className="mt-3 text-3xl font-black text-white">
                  {agent.name}
                </h3>

                <span className="mt-2 inline-block rounded bg-green-400/10 px-2 py-1 text-[10px] font-bold tracking-wider text-green-400">
                  OFFICIAL GAME DATA
                </span>

                <div className="mt-8 border-t border-white/10 pt-3">
                  <p className="text-xs text-gray-400">
                    Agent ID
                  </p>
                  <p className="mt-1 text-xs text-gray-300 break-all">
                    {agent.id}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

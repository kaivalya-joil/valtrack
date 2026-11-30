
import {
  Trophy,
  Target,
  Crosshair,
  TrendingUp,
  ChevronUp,
} from "lucide-react";

export default function CompetitiveOverview({ playerStats }) {
  const stats = [
    {
      label: "Win Rate",
      value: `${playerStats.win_rate}%`,
      detail: "Demo win percentage",
      icon: Trophy,
      color: "text-yellow-400",
    },
    {
      label: "K/D Ratio",
      value: playerStats.kd_ratio,
      detail: "Demo kill/death ratio",
      icon: Crosshair,
      color: "text-green-400",
    },
    {
      label: "Average ACS",
      value: playerStats.average_acs,
      detail: "Average combat score",
      icon: Target,
      color: "text-blue-400",
    },
    {
      label: "Headshot %",
      value: `${playerStats.headshot_percentage}%`,
      detail: "Demo headshot percentage",
      icon: TrendingUp,
      color: "text-purple-400",
    },
  ];

  return (
    <section className="space-y-5">

      <div>
        <h2 className="text-xl font-bold text-white">
          Competitive Overview
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Your sample ranked performance
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

        <div className="bg-gradient-to-br from-red-950/60 to-[#17171f] border border-red-500/20 rounded-xl p-6">

          <div className="flex items-center justify-between">
            <span className="text-xs tracking-widest text-gray-400">
              SAMPLE RANK
            </span>

            <Trophy className="text-yellow-400" size={20} />
          </div>

          <div className="mt-5">
            <p className="text-3xl font-black text-white">
              DIAMOND II
            </p>

            <p className="text-sm text-gray-400 mt-2">
              Demonstration rank
            </p>
          </div>

          <div className="mt-7">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">
                Sample Rank Rating
              </span>

              <span className="text-sm font-bold text-white">
                67 / 100 RR
              </span>
            </div>

            <div className="h-2 bg-black/40 rounded-full overflow-hidden">
              <div className="h-full w-[67%] bg-red-500 rounded-full" />
            </div>

            <div className="flex justify-between mt-2 text-xs text-gray-500">
              <span>0 RR</span>
              <span>100 RR</span>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 text-green-400 text-sm">
            <ChevronUp size={17} />
            Sample rank progression
          </div>

        </div>

        <div className="xl:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="bg-[#17171f] border border-white/5 rounded-xl p-5 hover:border-white/15 transition"
              >

                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-400">
                    {stat.label}
                  </p>

                  <Icon size={19} className={stat.color} />
                </div>

                <h3 className="text-3xl font-black text-white mt-5">
                  {stat.value}
                </h3>

                <p className={`text-xs mt-2 ${stat.color}`}>
                  {stat.detail}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

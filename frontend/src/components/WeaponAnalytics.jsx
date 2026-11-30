
import { Crosshair, Target, BarChart3, Lock } from "lucide-react";

export default function WeaponAnalytics() {
  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-white">
          Weapon Analytics
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Your weapon usage and shooting accuracy
        </p>
      </div>

      <div className="text-xs text-yellow-400">
        WEAPON DATA NOT AVAILABLE — Awaiting weapon-level match records
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-white/5 bg-[#17171f] p-5">
          <Crosshair className="text-red-400" size={22} />
          <p className="mt-4 text-sm text-gray-500">
            Total Weapon Kills
          </p>
          <h3 className="mt-1 text-3xl font-black text-gray-500">
            —
          </h3>
        </div>

        <div className="rounded-xl border border-white/5 bg-[#17171f] p-5">
          <Target className="text-green-400" size={22} />
          <p className="mt-4 text-sm text-gray-500">
            Overall Headshot Rate
          </p>
          <h3 className="mt-1 text-3xl font-black text-gray-500">
            —
          </h3>
        </div>

        <div className="rounded-xl border border-white/5 bg-[#17171f] p-5">
          <BarChart3 className="text-blue-400" size={22} />
          <p className="mt-4 text-sm text-gray-500">
            Most Used Weapon
          </p>
          <h3 className="mt-1 text-3xl font-black text-gray-500">
            —
          </h3>
        </div>
      </div>

      <div className="rounded-xl border border-white/5 bg-[#17171f] p-8">
        <div className="flex flex-col items-center text-center py-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10">
            <Lock className="text-red-400" size={28} />
          </div>

          <h3 className="mt-5 text-lg font-bold text-white">
            Weapon Statistics Coming Soon
          </h3>

          <p className="mt-2 max-w-lg text-sm leading-6 text-gray-400">
            VALTRACK currently stores match-level statistics but
            does not yet have weapon-specific kill records.
            Weapon kills, headshot percentages and usage
            statistics will appear once this data is available.
          </p>

          <span className="mt-5 rounded-lg border border-white/10 px-4 py-2 text-xs text-gray-500">
            Data collection pending
          </span>
        </div>
      </div>
    </section>
  );
}

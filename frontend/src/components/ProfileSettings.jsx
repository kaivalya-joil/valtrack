
import { useState } from "react";
import { User, Shield, Save } from "lucide-react";

export default function ProfileSettings() {
  const [profile, setProfile] = useState({
    playerName: "Player",
    riotId: "",
    tag: "",
    region: "Asia Pacific",
    rank: "Diamond II",
    role: "Duelist",
  });

  const [saved, setSaved] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setProfile((current) => ({
      ...current,
      [name]: value,
    }));
    setSaved(false);
  }

  function handleSave(event) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white">Player Profile</h2>
        <p className="mt-1 text-sm text-gray-500">
          Manage your VALORANT tracker profile
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="rounded-xl border border-white/5 bg-[#17171f] p-6">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-red-500/40 bg-red-500/10">
              <User size={42} className="text-red-400" />
            </div>

            <h3 className="mt-4 text-xl font-bold text-white">
              {profile.playerName || "Player"}
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {profile.riotId
                ? `${profile.riotId}#${profile.tag || "TAG"}`
                : "Riot ID not set"}
            </p>

            <div className="mt-5 flex items-center gap-2 rounded-lg bg-red-500/10 px-4 py-2 text-red-400">
              <Shield size={17} />
              <span className="text-sm font-semibold">{profile.rank}</span>
            </div>

            <div className="mt-6 w-full border-t border-white/5 pt-5">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Region</span>
                <span className="text-white">{profile.region}</span>
              </div>
              <div className="mt-3 flex justify-between text-sm">
                <span className="text-gray-500">Preferred Role</span>
                <span className="text-white">{profile.role}</span>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSave}
          className="space-y-5 rounded-xl border border-white/5 bg-[#17171f] p-6 xl:col-span-2"
        >
          <h3 className="text-lg font-bold text-white">
            Edit Profile
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Player Name
              </label>
              <input
                name="playerName"
                value={profile.playerName}
                onChange={handleChange}
                placeholder="Your player name"
                className="w-full rounded-lg border border-white/10 bg-[#0c0c12] px-4 py-3 text-white outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Riot ID
              </label>
              <input
                name="riotId"
                value={profile.riotId}
                onChange={handleChange}
                placeholder="Your Riot ID"
                className="w-full rounded-lg border border-white/10 bg-[#0c0c12] px-4 py-3 text-white outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Tagline
              </label>
              <input
                name="tag"
                value={profile.tag}
                onChange={handleChange}
                placeholder="Example: 1234"
                className="w-full rounded-lg border border-white/10 bg-[#0c0c12] px-4 py-3 text-white outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Region
              </label>
              <select
                name="region"
                value={profile.region}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-[#0c0c12] px-4 py-3 text-white outline-none focus:border-red-500"
              >
                <option>Asia Pacific</option>
                <option>North America</option>
                <option>Europe</option>
                <option>Brazil</option>
                <option>Latin America</option>
                <option>Korea</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Current Rank
              </label>
              <select
                name="rank"
                value={profile.rank}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-[#0c0c12] px-4 py-3 text-white outline-none focus:border-red-500"
              >
                {[
                  "Unranked",
                  "Iron I", "Iron II", "Iron III",
                  "Bronze I", "Bronze II", "Bronze III",
                  "Silver I", "Silver II", "Silver III",
                  "Gold I", "Gold II", "Gold III",
                  "Platinum I", "Platinum II", "Platinum III",
                  "Diamond I", "Diamond II", "Diamond III",
                  "Ascendant I", "Ascendant II", "Ascendant III",
                  "Immortal I", "Immortal II", "Immortal III",
                  "Radiant",
                ].map((rank) => (
                  <option key={rank}>{rank}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Preferred Role
              </label>
              <select
                name="role"
                value={profile.role}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-[#0c0c12] px-4 py-3 text-white outline-none focus:border-red-500"
              >
                <option>Duelist</option>
                <option>Controller</option>
                <option>Initiator</option>
                <option>Sentinel</option>
                <option>Flex</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-white/5 pt-5">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-red-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-600"
            >
              <Save size={17} />
              Save Profile
            </button>

            {saved && (
              <span className="text-sm text-green-400">
                Profile updated!
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

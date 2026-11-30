
import {
  LayoutDashboard,
  History,
  Crosshair,
  Map,
  Trophy,
  Settings,
  User,
  Target
} from "lucide-react";

const menuItems = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Match History", icon: History },
  { name: "Agents", icon: User },
  { name: "Maps", icon: Map },
  { name: "Weapons", icon: Crosshair },
  { name: "Performance", icon: Target },
];

export default function Sidebar() {
  return (
    <aside className="w-64 shrink-0 min-h-screen ... bg-[#111116] border-r border-white/5 p-5 flex flex-col">

      <div className="mb-12">
        <h1 className="text-2xl font-black tracking-wider text-red-500">
          VALTRACK
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          PERSONAL TRACKER
        </p>
      </div>

      <p className="text-xs text-gray-500 uppercase mb-4">
        Menu
      </p>

      <nav className="space-y-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                index === 0
                  ? "bg-red-500/10 text-red-400 border border-red-500/20"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={18} />
              {item.name}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-white/5 pt-5">
        <button className="flex items-center gap-3 text-gray-400 hover:text-white">
          <Settings size={18} />
          Settings
        </button>
      </div>

    </aside>
  );
}

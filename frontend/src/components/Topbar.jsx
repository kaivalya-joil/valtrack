


import { Search, Bell } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-20 border-b border-white/5 flex items-center justify-between px-8">

      <div>
        <h2 className="text-white text-lg font-semibold">
          Dashboard
        </h2>
        <p className="text-gray-500 text-xs">
          Your personal performance overview
        </p>
      </div>

      <div className="flex items-center gap-5">

        <button className="text-gray-400 hover:text-white">
          <Search size={20} />
        </button>

        <button className="text-gray-400 hover:text-white">
          <Bell size={20} />
        </button>

        <div className="w-10 h-10 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400 font-bold">
          K
        </div>

      </div>

    </header>
  );
}

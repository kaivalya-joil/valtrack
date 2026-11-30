
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="min-h-screen bg-[#0c0c12] flex">

      <Sidebar />

      <main className="flex-1 min-w-0">
        <Topbar />
        <Dashboard />
      </main>

    </div>
  );
}

export default App;

import { useState } from "react";
import ImportHistory from "./pages/ImportHistory";
import Dashboard from "./pages/Dashboard";
import Sidebar from "./components/Sidebar";
import "./App.css";
function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  return (
    <div className="app-layout">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === "dashboard" ? <Dashboard /> : <ImportHistory />}
    </div>
  );
}

export default App;

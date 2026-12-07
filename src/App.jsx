import Sidebar from "./components/Sidebar";
import Workspace from "./components/Workspace";
import "./App.css";
function App() {
  return (
    <div className="app-layout">
      <Sidebar/>
      <Workspace/>
    </div>
  )
}

export default App;
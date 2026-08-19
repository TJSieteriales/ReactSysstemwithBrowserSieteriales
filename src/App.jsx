import { Outlet } from "react-router-dom";
import Navbar from "../layout/Navbar";
import Sidebar from "../layout/Sidebar";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <div className="d-flex flex-grow-1">
        <Sidebar />

        <main className="flex-grow-1 p-4 bg-light">
          <Outlet />
        </main>
      </div>

      <footer className="bg-dark text-white text-center p-3">
        <p className="mb-0">© 2026 My React System</p>
      </footer>
    </div>
  );
}

export default App;
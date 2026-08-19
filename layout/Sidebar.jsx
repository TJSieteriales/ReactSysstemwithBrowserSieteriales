import { NavLink } from "react-router-dom";

function Sidebar() {
  const linkStyle = ({ isActive }) =>
    "nav-link sidebar-link" + (isActive ? " active" : " text-white");

  return (
    <aside
      className="bg-dark text-white p-3"
      style={{ width: "250px", minHeight: "100%" }}
    >
      <h4 className="mb-4">Menu</h4>

      <ul className="nav nav-pills flex-column">
        <li className="nav-item mb-2">
          <NavLink to="/" end className={linkStyle}>
            Dashboard
          </NavLink>
        </li>

        <li className="nav-item mb-2">
          <NavLink to="/Profile" className={linkStyle}>
            Profile
          </NavLink>
        </li>

        <li className="nav-item mb-2">
          <NavLink to="/State" className={linkStyle}>
            State
          </NavLink>
        </li>

        <li className="nav-item mb-2">
          <a href="#" className="nav-link sidebar-link text-white">
            Settings
          </a>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;
import { Link, useLocation, useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";
import "./Menubax.css";
import { useContext } from "react";
import { AppContext } from "../../Context/AppContext.jsx";

function Menubax() {
  const context = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();

  // 🛡️ safety check
  if (!context) {
    console.error("AppContext not found");
    return null;
  }

  const { setAuthData, auth } = context;

  const isAdmin = auth.role == "ROLE_ADMIN";

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setAuthData(null, null);
    navigate("/login");
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-2">
      {/* ✅ Use Link instead of <a> */}
      <Link className="navbar-brand" to="/dashboard">
        <img src={assets.logo} alt="Logo" height="40" />
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse p-2" id="navbarNav">
        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <Link
              className={`nav-link ${isActive("/dashboard") ? "fw-bold text-warning" : ""}`}
              to="/dashboard"
            >
              Dashboard
            </Link>
          </li>
          <li className="nav-item">
            <Link
              className={`nav-link ${isActive("/explore") ? "fw-bold text-warning" : ""}`}
              to="/explore"
            >
              Explore
            </Link>
          </li>
          {isAdmin && (
            <>
              <li className="nav-item">
                <Link
                  className={`nav-link ${isActive("/items") ? "fw-bold text-warning" : ""}`}
                  to="/items"
                >
                  Manage Items
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className={`nav-link ${isActive("/categories") ? "fw-bold text-warning" : ""}`}
                  to="/categories"
                >
                  Manage Categories
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className={`nav-link ${isActive("/users") ? "fw-bold text-warning" : ""}`}
                  to="/users"
                >
                  Manage Users
                </Link>
              </li>
            </>
          )}
          <li className="nav-item">
            <Link
              className={`nav-link ${isActive("/orders") ? "fw-bold text-warning" : ""}`}
              to="/orders"
            >
              Order History
            </Link>
          </li>
        </ul>

        {/* Dropdown */}
        <ul className="navbar-nav ms-auto me-3">
          <li className="nav-item dropdown">
            <a
              href="#"
              className="nav-link dropdown-toggle"
              data-bs-toggle="dropdown"
            >
              <img src={assets.profile} alt="profile" height={32} width={32} />
            </a>

            <ul className="dropdown-menu dropdown-menu-end">
              <li>
                <button className="dropdown-item">Settings</button>
              </li>
              <li>
                <button className="dropdown-item">Activity Logs</button>
              </li>
              <li>
                <hr className="dropdown-divider" />
              </li>
              <li>
                <button className="dropdown-item" onClick={logout}>
                  Logout
                </button>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Menubax;

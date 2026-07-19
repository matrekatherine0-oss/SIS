import { useNavigate } from "react-router-dom";
import { useSidebar } from "../context/SidebarContext";
import "bootstrap-icons/font/bootstrap-icons.css";

function Navbar() {
  const navigate = useNavigate();
  const { toggleSidebar } = useSidebar();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-dark bg-primary px-3">

      <div className="d-flex align-items-center">

        <button
          className="btn btn-primary me-3"
          onClick={toggleSidebar}
        >
          <i className="bi bi-list fs-3"></i>
        </button>

        <span className="navbar-brand mb-0">
          Student Information System
        </span>

      </div>

      <div className="d-flex align-items-center">

        <div
          className="rounded-circle bg-light text-primary fw-bold d-flex justify-content-center align-items-center me-2"
          style={{
            width: "40px",
            height: "40px",
            fontSize: "18px",
          }}
        >
          {user?.fullname?.charAt(0).toUpperCase()}
        </div>

        <span className="text-white me-3">
          {user?.fullname}
        </span>

        <button
          className="btn btn-outline-light btn-sm"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;
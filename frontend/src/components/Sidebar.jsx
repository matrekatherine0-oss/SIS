import { NavLink } from "react-router-dom";
import { useSidebar } from "../context/SidebarContext";
import "bootstrap-icons/font/bootstrap-icons.css";

function Sidebar() {
  const { collapsed } = useSidebar();

  return (
    <div
      className="bg-dark text-white"
      style={{
        width: collapsed ? "80px" : "250px",
        minHeight: "100vh",
        transition: "0.3s",
      }}
    >
      <div className="p-3">

        {!collapsed && (
          <>
            <h4>SIS Menu</h4>
            <hr />
          </>
        )}

        <ul className="nav flex-column">

          <li className="nav-item mb-3">
           <NavLink
  to="/dashboard"
  className={({ isActive }) =>
    `nav-link ${isActive ? "bg-primary rounded text-white" : "text-white"}`
  }
>
              <i className="bi bi-speedometer2"></i>

              {!collapsed && (
                <span className="ms-2">
                  Dashboard
                </span>
              )}
            </NavLink>
          </li>

          <li className="nav-item mb-3">
            <NavLink
  to="/students"
  className={({ isActive }) =>
    `nav-link ${isActive ? "bg-primary rounded text-white" : "text-white"}`
  }
>
              <i className="bi bi-mortarboard-fill"></i>

              {!collapsed && (
                <span className="ms-2">
                  Students
                </span>
              )}
            </NavLink>
          </li>

          <li className="nav-item mb-3">
  <NavLink
    to="/courses"
    className={({ isActive }) =>
      `nav-link ${isActive ? "bg-primary rounded text-white" : "text-white"}`
    }
  >
    <i className="bi bi-book-fill"></i>

    {!collapsed && (
      <span className="ms-2">
        Courses
      </span>
    )}
  </NavLink>
</li>
<li className="nav-item mb-3">
  <NavLink
    to="/subjects"
    className={({ isActive }) =>
      `nav-link ${isActive ? "bg-primary rounded text-white" : "text-white"}`
    }
  >
    <i className="bi bi-journal-bookmark-fill"></i>

    {!collapsed && (
      <span className="ms-2">
        Subjects
      </span>
    )}
  </NavLink>
</li>

<li className="nav-item mb-3">
  <NavLink
    to="/grades"
    className={({ isActive }) =>
      `nav-link ${isActive ? "bg-primary rounded text-white" : "text-white"}`
    }
  >
    <i className="bi bi-journal-check"></i>

    {!collapsed && (
      <span className="ms-2">
        Grades
      </span>
    )}
  </NavLink>
</li>

        </ul>

      </div>
    </div>
  );
}

export default Sidebar;
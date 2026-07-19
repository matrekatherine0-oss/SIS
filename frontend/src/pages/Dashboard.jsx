import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "bootstrap-icons/font/bootstrap-icons.css";

function Dashboard() {

  const [stats, setStats] = useState({
  total_students: 0,
  male_students: 0,
  female_students: 0,
  total_courses: 0,
});

const [recentStudents, setRecentStudents] = useState([]);

useEffect(() => {
  fetchDashboardStats();
  fetchRecentStudents();
}, []);

const fetchDashboardStats = async () => {
  try {
    const response = await axios.get(
      "http://localhost/Student_Information_System/backend/api/dashboard_stats.php"
    );

    if (response.data.success) {
      setStats(response.data.data);
    }
  } catch (error) {
    console.error(error);
  }
};

const fetchRecentStudents = async () => {
  try {
    const response = await axios.get(
      "http://localhost/Student_Information_System/backend/api/recent_students.php"
    );

    if (response.data.success) {
      setRecentStudents(response.data.data);
    }
  } catch (error) {
    console.error(error);
  }
};


  return (
    <>
            <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div className="container-fluid p-4">

          <h2>Dashboard</h2>

          <hr />

          <div className="row g-4">

            <div className="col-md-3">
              <div className="card shadow border-0">
                <div className="card-body text-center">
                  <i className="bi bi-people-fill fs-1 text-primary"></i>
                  <h6 className="mt-3">Total Students</h6>
                  <h2>{stats.total_students}</h2>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow border-0">
                <div className="card-body text-center">
                  <i className="bi bi-person-fill fs-1 text-success"></i>
                  <h6 className="mt-3">Male Students</h6>
                  <h2>{stats.male_students}</h2>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow border-0">
                <div className="card-body text-center">
                  <i className="bi bi-person-fill-check fs-1 text-danger"></i>
                  <h6 className="mt-3">Female Students</h6>
                  <h2>{stats.female_students}</h2>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card shadow border-0">
                <div className="card-body text-center">
                  <i className="bi bi-book-half fs-1 text-warning"></i>
                  <h6 className="mt-3">Total Courses</h6>
                  <h2>{stats.total_courses}</h2>
                </div>
              </div>
            </div>

          </div>

          <div className="card shadow mt-4">
            <div className="card-header">
              <h5 className="mb-0">
                <i className="bi bi-clock-history me-2"></i>
                Recently Added Students
              </h5>
            </div>

            <div className="card-body">
              <table className="table table-hover align-middle">

                <thead className="table-light">
                  <tr>
                    <th>Photo</th>
                    <th>Student ID</th>
                    <th>Name</th>
                    <th>Course</th>
                    <th>Year</th>
                  </tr>
                </thead>

                <tbody>

                  {recentStudents.map((student) => (
                    <tr key={student.id}>
                      <td>
                        <img
                          src={
                            student.photo
                              ? `http://localhost/Student_Information_System/backend/uploads/${student.photo}`
                              : "https://via.placeholder.com/45"
                          }
                          alt=""
                          style={{
                            width: "45px",
                            height: "45px",
                            borderRadius: "50%",
                            objectFit: "cover",
                          }}
                        />
                      </td>

                      <td>{student.student_id}</td>

                      <td>
                        {student.first_name} {student.last_name}
                      </td>

                      <td>{student.course}</td>

                      <td>{student.year_level}</td>
                    </tr>
                  ))}

                </tbody>

              </table>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default Dashboard;
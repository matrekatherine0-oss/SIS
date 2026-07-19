import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Grades() {

  const [grades, setGrades] = useState([]);

  useEffect(() => {
    fetchGrades();
  }, []);

  const fetchGrades = async () => {

    try {

      const response = await axios.get(
        "http://localhost/Student_Information_System/backend/api/get_grades.php"
      );

      if (response.data.success) {
        setGrades(response.data.data);
      }

    } catch (error) {
      console.error(error);
    }

  };

  const deleteGrade = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this grade?"
    );

    if (!confirmDelete) return;

    try {

      const response = await axios.delete(
        `http://localhost/Student_Information_System/backend/api/delete_grade.php?id=${id}`
      );

      if (response.data.success) {

        alert("Grade deleted successfully.");
        fetchGrades();

      } else {

        alert(response.data.message);

      }

    } catch (error) {

      console.error(error);
      alert("Unable to connect to the server.");

    }

  };

  return (
    <>
      <Navbar />

      <div className="d-flex">

        <Sidebar />

        <div className="container-fluid p-4">

          <div className="d-flex justify-content-between align-items-center mb-3">

            <h2>Grades</h2>

            <Link
              to="/grades/add"
              className="btn btn-primary"
            >
              + Add Grade
            </Link>

          </div>

          <div className="card shadow">

            <div className="card-body">

              <table className="table table-hover">

                <thead>

                  <tr>
                    <th>Student</th>
                    <th>Subject</th>
                    <th>Course</th>
                    <th>Semester</th>
                    <th>School Year</th>
                    <th>Grade</th>
                    <th width="180">Action</th>
                  </tr>

                </thead>

                <tbody>

                  {grades.map((grade) => (

                    <tr key={grade.id}>

                      <td>
                        {grade.last_name}, {grade.first_name}
                      </td>

                      <td>{grade.subject}</td>

                      <td>{grade.course}</td>

                      <td>{grade.semester}</td>

                      <td>{grade.school_year}</td>

                      <td>{grade.grade}</td>

                      <td>

                        <Link
                          to={`/grades/edit/${grade.id}`}
                          className="btn btn-warning btn-sm me-2"
                        >
                          Edit
                        </Link>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteGrade(grade.id)}
                        >
                          Delete
                        </button>

                      </td>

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

export default Grades;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Subjects() {

  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {

      const response = await axios.get(
        "http://localhost/Student_Information_System/backend/api/get_subjects.php"
      );

      if (response.data.success) {
        setSubjects(response.data.data);
      }

    } catch (error) {
      console.error(error);
    }
  };

  const deleteSubject = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this subject?"
    );

    if (!confirmDelete) return;

    try {

      const response = await axios.delete(
        `http://localhost/Student_Information_System/backend/api/delete_subject.php?id=${id}`
      );

      if (response.data.success) {
        alert("Subject deleted successfully.");
        fetchSubjects();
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

            <h2>Subjects</h2>

            <Link
              to="/subjects/add"
              className="btn btn-primary"
            >
              + Add Subject
            </Link>

          </div>

          <div className="card shadow">

            <div className="card-body">

              <table className="table table-hover">

                <thead>

                  <tr>
                    <th>ID</th>
                    <th>Subject Code</th>
                    <th>Subject Name</th>
                    <th>Units</th>
                    <th>Course</th>
                    <th>Year</th>
                    <th>Semester</th>
                    <th width="180">Action</th>
                  </tr>

                </thead>

                <tbody>

                  {subjects.map((subject) => (

                    <tr key={subject.id}>

                      <td>{subject.id}</td>
                      <td>{subject.subject_code}</td>
                      <td>{subject.subject_name}</td>
                      <td>{subject.units}</td>
                      <td>{subject.course_code}</td>
                      <td>{subject.year_level}</td>
                      <td>{subject.semester}</td>

                      <td>

                        <Link
                          to={`/subjects/edit/${subject.id}`}
                          className="btn btn-warning btn-sm me-2"
                        >
                          Edit
                        </Link>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteSubject(subject.id)}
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

export default Subjects;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Courses() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {

      const response = await axios.get(
        "http://localhost/Student_Information_System/backend/api/get_courses.php"
      );

      if (response.data.success) {
        setCourses(response.data.data);
      }

    } catch (error) {
      console.error(error);
    }
  };

  const deleteCourse = async (id) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this course?"
  );

  if (!confirmDelete) return;

  try {

    const response = await axios.delete(
      `http://localhost/Student_Information_System/backend/api/delete_course.php?id=${id}`
    );

    if (response.data.success) {
      alert("Course deleted successfully.");
      fetchCourses();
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

            <h2>Courses</h2>

            <Link
              to="/courses/add"
              className="btn btn-primary"
            >
              + Add Course
            </Link>

          </div>

          <div className="card shadow">

            <div className="card-body">

              <table className="table table-hover">

                <thead>

                  <tr>
                    <th>ID</th>
                    <th>Course Code</th>
                    <th>Course Name</th>
                    <th width="180">Action</th>
                  </tr>

                </thead>

                <tbody>

                  {courses.map((course) => (

                    <tr key={course.id}>

                      <td>{course.id}</td>

                      <td>{course.course_code}</td>

                      <td>{course.course_name}</td>

                      <td>

                        <Link
                          to={`/courses/edit/${course.id}`}
                          className="btn btn-warning btn-sm me-2"
                        >
                          Edit
                        </Link>

                        <button
  className="btn btn-danger btn-sm"
  onClick={() => deleteCourse(course.id)}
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

export default Courses;
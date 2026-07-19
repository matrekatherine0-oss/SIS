import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function AddCourse() {

  const navigate = useNavigate();

  const [course, setCourse] = useState({
    course_code: "",
    course_name: "",
  });

  const handleChange = (e) => {
    setCourse({
      ...course,
      [e.target.name]: e.target.value,
    });
  };

  const saveCourse = async () => {
    try {

      const response = await axios.post(
        "http://localhost/Student_Information_System/backend/api/add_course.php",
        course
      );

      if (response.data.success) {
        alert("Course added successfully.");
        navigate("/courses");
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

          <h2>Add Course</h2>

          <hr />

          <div className="card shadow">

            <div className="card-body">

              <div className="mb-3">

                <label>Course Code</label>

                <input
                  type="text"
                  name="course_code"
                  className="form-control"
                  value={course.course_code}
                  onChange={handleChange}
                />

              </div>

              <div className="mb-3">

                <label>Course Name</label>

                <input
                  type="text"
                  name="course_name"
                  className="form-control"
                  value={course.course_name}
                  onChange={handleChange}
                />

              </div>

              <button
                className="btn btn-success"
                onClick={saveCourse}
              >
                Save Course
              </button>

            </div>

          </div>

        </div>

      </div>

    </>
  );
}

export default AddCourse;
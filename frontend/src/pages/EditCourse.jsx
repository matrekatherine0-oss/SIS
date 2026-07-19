import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function EditCourse() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState({
    course_code: "",
    course_name: "",
  });

  useEffect(() => {
    fetchCourse();
  }, []);

  const fetchCourse = async () => {
    try {

      const response = await axios.get(
        `http://localhost/Student_Information_System/backend/api/get_course.php?id=${id}`
      );

      if (response.data.success) {
        setCourse(response.data.data);
      }

    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    setCourse({
      ...course,
      [e.target.name]: e.target.value,
    });
  };

  const updateCourse = async () => {

    try {

      const response = await axios.put(
        `http://localhost/Student_Information_System/backend/api/update_course.php?id=${id}`,
        course
      );

      if (response.data.success) {
        alert("Course updated successfully.");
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

          <h2>Edit Course</h2>

          <hr />

          <div className="card shadow">

            <div className="card-body">

              <div className="mb-3">

                <label>Course Code</label>

                <input
                  type="text"
                  className="form-control"
                  name="course_code"
                  value={course.course_code}
                  onChange={handleChange}
                />

              </div>

              <div className="mb-3">

                <label>Course Name</label>

                <input
                  type="text"
                  className="form-control"
                  name="course_name"
                  value={course.course_name}
                  onChange={handleChange}
                />

              </div>

              <button
                className="btn btn-primary"
                onClick={updateCourse}
              >
                Update Course
              </button>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default EditCourse;
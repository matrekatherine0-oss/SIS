import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function EditSubject() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);

  const [formData, setFormData] = useState({
    subject_code: "",
    subject_name: "",
    units: "",
    course_code: "",
    year_level: "",
    semester: ""
  });

  useEffect(() => {
    fetchSubject();
    fetchCourses();
  }, []);

  const fetchSubject = async () => {
    try {

      const response = await axios.get(
        `http://localhost/Student_Information_System/backend/api/get_subject.php?id=${id}`
      );

      if (response.data.success) {
        setFormData(response.data.data);
      }

    } catch (error) {
      console.error(error);
    }
  };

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const updateSubject = async () => {

    try {

      const response = await axios.post(
        "http://localhost/Student_Information_System/backend/api/update_subject.php",
        {
          id,
          ...formData
        }
      );

      if (response.data.success) {

        alert("Subject updated successfully.");

        navigate("/subjects");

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

          <h2>Edit Subject</h2>

          <hr />

          <div className="card shadow">

            <div className="card-body">

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label>Subject Code</label>

                  <input
                    type="text"
                    className="form-control"
                    name="subject_code"
                    value={formData.subject_code}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Subject Name</label>

                  <input
                    type="text"
                    className="form-control"
                    name="subject_name"
                    value={formData.subject_name}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Units</label>

                  <input
                    type="number"
                    className="form-control"
                    name="units"
                    value={formData.units}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-3 mb-3">
                  <label>Course</label>

                  <select
                    className="form-control"
                    name="course_code"
                    value={formData.course_code}
                    onChange={handleChange}
                  >
                    <option value="">Select Course</option>

                    {courses.map((course) => (
                      <option
                        key={course.id}
                        value={course.course_code}
                      >
                        {course.course_code}
                      </option>
                    ))}

                  </select>
                </div>

                <div className="col-md-3 mb-3">
                  <label>Year Level</label>

                  <select
                    className="form-control"
                    name="year_level"
                    value={formData.year_level}
                    onChange={handleChange}
                  >
                    <option value="1">1st Year</option>
                    <option value="2">2nd Year</option>
                    <option value="3">3rd Year</option>
                    <option value="4">4th Year</option>
                  </select>
                </div>

                <div className="col-md-3 mb-3">
                  <label>Semester</label>

                  <select
                    className="form-control"
                    name="semester"
                    value={formData.semester}
                    onChange={handleChange}
                  >
                    <option value="1st">1st</option>
                    <option value="2nd">2nd</option>
                    <option value="Summer">Summer</option>
                  </select>
                </div>

              </div>

              <button
                className="btn btn-success"
                onClick={updateSubject}
              >
                Update Subject
              </button>

            </div>

          </div>

        </div>

      </div>

    </>
  );
}

export default EditSubject;
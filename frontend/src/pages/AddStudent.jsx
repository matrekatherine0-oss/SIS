import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function AddStudent() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    student_id: "",
    first_name: "",
    middle_name: "",
    last_name: "",
    gender: "Male",
    birthdate: "",
    contact_number: "",
    email: "",
    course: "",
    year_level: "",
    section: "",
    photo: null,
  });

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePhotoChange = (e) => {
    setFormData({
      ...formData,
      photo: e.target.files[0],
    });
  };

  const saveStudent = async () => {
    try {

      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      const response = await axios.post(
        "http://localhost/Student_Information_System/backend/api/add_student.php",
        data
      );

      if (response.data.success) {
        alert("Student added successfully!");
        navigate("/students");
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

          <h2>Add Student</h2>

          <hr />

          <div className="card shadow">
            <div className="card-body">

              <div className="row">

                <div className="col-md-6 mb-3">
                  <label>Student ID</label>
                  <input
                    type="text"
                    name="student_id"
                    className="form-control"
                    value={formData.student_id}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>First Name</label>
                  <input
                    type="text"
                    name="first_name"
                    className="form-control"
                    value={formData.first_name}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Middle Name</label>
                  <input
                    type="text"
                    name="middle_name"
                    className="form-control"
                    value={formData.middle_name}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="last_name"
                    className="form-control"
                    value={formData.last_name}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Student Photo</label>
                  <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    onChange={handlePhotoChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Gender</label>
                  <select
                    name="gender"
                    className="form-control"
                    value={formData.gender}
                    onChange={handleChange}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label>Birthdate</label>
                  <input
                    type="date"
                    name="birthdate"
                    className="form-control"
                    value={formData.birthdate}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Contact Number</label>
                  <input
                    type="text"
                    name="contact_number"
                    className="form-control"
                    value={formData.contact_number}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
  <label>Course</label>

  <select
    name="course"
    className="form-control"
    value={formData.course}
    onChange={handleChange}
  >
    <option value="">-- Select Course --</option>

    {courses.map((course) => (
      <option
        key={course.id}
        value={course.course_code}
      >
        {course.course_code} - {course.course_name}
      </option>
    ))}
  </select>

</div>

                <div className="col-md-3 mb-3">
                  <label>Year Level</label>
                 <select
  name="year_level"
  className="form-control"
  value={formData.year_level}
  onChange={handleChange}
>
  <option value="">-- Select Year Level --</option>
  <option value="1">1st Year</option>
  <option value="2">2nd Year</option>
  <option value="3">3rd Year</option>
  <option value="4">4th Year</option>
</select>
                </div>

                <div className="col-md-3 mb-3">
                  <label>Section</label>
                  <input
                    type="text"
                    name="section"
                    className="form-control"
                    value={formData.section}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <button
                className="btn btn-success"
                onClick={saveStudent}
              >
                Save Student
              </button>

            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default AddStudent;
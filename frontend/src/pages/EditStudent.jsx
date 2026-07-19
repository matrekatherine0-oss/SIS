import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function EditStudent() {

  const { id } = useParams();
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
});

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

useEffect(() => {
  fetchStudent();
}, []);

const fetchStudent = async () => {
  try {
    const response = await axios.get(
      `http://localhost/Student_Information_System/backend/api/get_student.php?id=${id}`
    );

    if (response.data.success) {
      setFormData(response.data.data);
    } else {
      alert(response.data.message);
      navigate("/students");
    }
  } catch (error) {
    console.error(error);
    alert("Unable to load student.");
  }
};

const updateStudent = async () => {
  try {
    const response = await axios.post(
      "http://localhost/Student_Information_System/backend/api/update_student.php",
      {
        id,
        ...formData,
      }
    );

    if (response.data.success) {
      alert("Student updated successfully!");
      navigate("/students");
    } else {
      alert(response.data.message);
    }
  } catch (error) {
    console.error(error);
    alert("Unable to update student.");
  }
};

  return (
    <>
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div className="container-fluid p-4">

          <h2>Edit Student</h2>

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
                  <label>Gender</label>
                  <select
  name="gender"
  className="form-select"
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
                  <input
  type="text"
  name="course"
  className="form-control"
  value={formData.course}
  onChange={handleChange}
/>
                </div>

                <div className="col-md-3 mb-3">
                  <label>Year Level</label>
                 <input
  type="number"
  name="year_level"
  className="form-control"
  value={formData.year_level}
  onChange={handleChange}
/>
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
  className="btn btn-warning"
  onClick={updateStudent}
>
  Update Student
</button>

            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default EditStudent;
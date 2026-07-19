import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function EditGrade() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    student_id: "",
    subject: "",
    semester: "",
    school_year: "",
    grade: ""
  });

  useEffect(() => {
    fetchStudents();
    fetchGrade();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const fetchStudents = async () => {
  try {

    const response = await axios.get(
      "http://localhost/Student_Information_System/backend/api/get_students.php"
    );

    if (response.data.success) {
      setStudents(response.data.data);
    }

  } catch (error) {
    console.error(error);
  }
};
const fetchGrade = async () => {
  try {

    const response = await axios.get(
      `http://localhost/Student_Information_System/backend/api/get_grade.php?id=${id}`
    );

    if (response.data.success) {
      setFormData(response.data.data);
    }

  } catch (error) {
    console.error(error);
  }
};
const updateGrade = async () => {
  try {

    const response = await axios.post(
  "http://localhost/Student_Information_System/backend/api/update_grade.php",
  {
    ...formData,
    id: id
  },
  {
    headers: {
      "Content-Type": "application/json"
    }
  }
);

    if (response.data.success) {
      alert("Grade updated successfully.");
      navigate("/grades");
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

        <h2>Edit Grade</h2>

        <hr />

        <div className="card shadow">

          <div className="card-body">

            <div className="row">

              <div className="col-md-6 mb-3">

                <label>Student</label>

                <select
                  name="student_id"
                  className="form-control"
                  value={formData.student_id}
                  onChange={handleChange}
                >

                  <option value="">
                    -- Select Student --
                  </option>

                  {students.map((student) => (

                    <option
                      key={student.id}
                      value={student.id}
                    >
                      {student.student_id} - {student.first_name} {student.last_name}
                    </option>

                  ))}

                </select>

              </div>

              <div className="col-md-6 mb-3">

                <label>Subject</label>

                <input
                  type="text"
                  className="form-control"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-3">

                <label>Semester</label>

                <select
                  className="form-control"
                  name="semester"
                  value={formData.semester}
                  onChange={handleChange}
                >
                  <option value="1st Semester">1st Semester</option>
                  <option value="2nd Semester">2nd Semester</option>
                  <option value="Summer">Summer</option>
                </select>

              </div>

              <div className="col-md-3 mb-3">

                <label>School Year</label>

                <input
                  type="text"
                  className="form-control"
                  name="school_year"
                  value={formData.school_year}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-3 mb-3">

                <label>Grade</label>

                <input
                  type="number"
                  step="0.25"
                  className="form-control"
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                />

              </div>

            </div>

            <button
              className="btn btn-primary"
              onClick={updateGrade}
            >
              Update Grade
            </button>

          </div>

        </div>

      </div>

    </div>

  </>
);
}

export default EditGrade;
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function AddGrade() {

  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);

  const [formData, setFormData] = useState({
    student_id: "",
    subject: "",
    course: "",
    semester: "",
    school_year: "",
    grade: ""
  });

  useEffect(() => {
    fetchStudents();
    fetchSubjects();
  }, []);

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

  const handleChange = (e) => {

    const { name, value } = e.target;

    if (name === "subject") {

      const selectedSubject = subjects.find(
        (subject) => subject.subject_name === value
      );

      if (selectedSubject) {

        setFormData({
          ...formData,
          subject: value,
          course: selectedSubject.course_code,
          semester: selectedSubject.semester
        });

      } else {

        setFormData({
          ...formData,
          subject: value
        });

      }

      return;
    }

    setFormData({
      ...formData,
      [name]: value
    });

  };

  const saveGrade = async () => {

  console.log(formData);

  try {

    const response = await axios.post(
      "http://localhost/Student_Information_System/backend/api/add_grade.php",
      formData,
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );

    console.log(response.data);

    if (response.data.success) {
      alert("Grade added successfully.");
      navigate("/grades");
    } else {
      alert(response.data.message);
    }

  } catch (error) {
    console.log(error);
    console.log(error.response);
  }

};

  return (
    <>
      <Navbar />

      <div className="d-flex">

        <Sidebar />

        <div className="container-fluid p-4">

          <h2>Add Grade</h2>

          <hr />

          <div className="card shadow">

            <div className="card-body">

              <div className="row">
                                <div className="col-md-6 mb-3">
                  <label>Student</label>

                  <select
                    className="form-control"
                    name="student_id"
                    value={formData.student_id}
                    onChange={handleChange}
                  >
                    <option value="">-- Select Student --</option>

                    {students.map((student) => (
                      <option key={student.id} value={student.id}>
                        {student.student_id} - {student.last_name}, {student.first_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label>Subject</label>

                  <select
                    className="form-control"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                  >
                    <option value="">-- Select Subject --</option>

                    {subjects.map((subject) => (
                      <option
                        key={subject.id}
                        value={subject.subject_name}
                      >
                        {subject.subject_code} - {subject.subject_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6 mb-3">
                  <label>Course</label>

                  <input
                    type="text"
                    className="form-control"
                    name="course"
                    value={formData.course}
                    readOnly
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Semester</label>

                  <input
                    type="text"
                    className="form-control"
                    name="semester"
                    value={formData.semester}
                    readOnly
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>School Year</label>

                  <input
                    type="text"
                    className="form-control"
                    name="school_year"
                    placeholder="Example: 2026-2027"
                    value={formData.school_year}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label>Grade</label>

                  <input
                    type="number"
                    step="0.01"
                    className="form-control"
                    name="grade"
                    value={formData.grade}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <button
                className="btn btn-success"
                onClick={saveGrade}
              >
                Save Grade
              </button>

            </div>

          </div>

        </div>

      </div>

    </>
  );
}

export default AddGrade;

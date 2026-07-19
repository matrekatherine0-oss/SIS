import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function StudentProfile() {

  const { id } = useParams();

const [student, setStudent] = useState(null);

useEffect(() => {
  fetchStudent();
}, []);

const fetchStudent = async () => {
  try {
    const response = await axios.get(
      `http://localhost/Student_Information_System/backend/api/get_student.php?id=${id}`
    );

    if (response.data.success) {
      setStudent(response.data.data);
    }
  } catch (error) {
    console.error(error);
  }
};

if (!student) {
  return <h3 className="text-center mt-5">Loading...</h3>;
}

  return (
    <>
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div className="container-fluid p-4">

          <h2>Student Profile</h2>

          <hr />

          <div className="card shadow">

            <div className="text-center mb-4">
  <img
    src={
      student.photo
        ? `http://localhost/Student_Information_System/backend/uploads/${student.photo}`
        : "https://via.placeholder.com/180x180?text=No+Photo"
    }
    alt="Student"
    className="img-thumbnail"
    style={{
      width: "180px",
      height: "180px",
      objectFit: "cover",
      borderRadius: "50%",
    }}
  />
</div>

            <div className="card-body">

              <table className="table">

                <tbody>

                  <tr>
                    <th width="200">Student ID</th>
                   <td>{student.student_id}</td>
                  </tr>

                  <tr>
                    <th>Full Name</th>
                   <td>
  {student.first_name} {student.middle_name} {student.last_name}
</td>
                  </tr>

                  <tr>
                    <th>Gender</th>
                    <td>{student.gender}</td>
                  </tr>

                  <tr>
                    <th>Birthdate</th>
                    <td>
  {new Date(student.birthdate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })}
</td>
                  </tr>

                  <tr>
                    <th>Contact Number</th>
                   <td>{student.contact_number}</td>
                  </tr>

                  <tr>
                    <th>Email</th>
                    <td>{student.email}</td>
                  </tr>

                  <tr>
                    <th>Course</th>
                    <td>{student.course}</td>
                  </tr>

                  <tr>
                    <th>Year Level</th>
                    <td>{student.year_level}</td>
                  </tr>

                  <tr>
                    <th>Section</th>
                   <td>{student.section}</td>
                  </tr>

                </tbody>

              </table>

              <div className="d-flex gap-2">
  <Link
    to="/students"
    className="btn btn-secondary"
  >
    Back
  </Link>

  <Link
    to={`/students/edit/${student.id}`}
    className="btn btn-primary"
  >
    Edit Student
  </Link>
</div>

            </div>

          </div>

        </div>
      </div>
    </>
  );
}

export default StudentProfile;
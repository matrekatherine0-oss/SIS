import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";


function Students() {
   const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

    useEffect(() => {
  fetchStudents();
}, []);

const fetchStudents = async () => {
  try {
    const response = await axios.get(
      "http://localhost/Student_Information_System/backend/api/students.php"
    );

    if (response.data.success) {
      setStudents(response.data.data);
    }
  } catch (error) {
    console.error(error);
  }
};

const deleteStudent = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this student?"
  );

  if (!confirmDelete) {
    return;
  }

  try {
    const response = await axios.post(
      "http://localhost/Student_Information_System/backend/api/delete_student.php",
      {
        id: id,
      }
    );

    if (response.data.success) {
      alert("Student deleted successfully!");

      // I-refresh ang listahan
      fetchStudents();
    } else {
      alert(response.data.message);
    }
  } catch (error) {
    console.error(error);
    alert("Unable to delete student.");
  }
};

const filteredStudents = students.filter((student) => {
  const keyword = search.toLowerCase();

  return (
    student.student_id.toLowerCase().includes(keyword) ||
    student.first_name.toLowerCase().includes(keyword) ||
    student.middle_name.toLowerCase().includes(keyword) ||
    student.last_name.toLowerCase().includes(keyword) ||
    student.course.toLowerCase().includes(keyword) ||
    student.section.toLowerCase().includes(keyword)
  );
});

  return (
    <>
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div className="container-fluid p-4">

          <h2>Student Information</h2>

          <hr />

          <div className="d-flex justify-content-between mb-3">

           <input
  type="text"
  className="form-control w-50"
  placeholder="Search student..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

            <Link to="/students/add" className="btn btn-success">
  + Add Student
</Link>

          </div>

          <table className="table table-bordered table-hover">

            <thead className="table-dark">
  <tr>
    <th>Photo</th>
    <th>Student ID</th>
    <th>Full Name</th>
    <th>Course</th>
    <th>Year Level</th>
    <th>Section</th>
    <th>Actions</th>
  </tr>
</thead>

             <tbody>
              
 {filteredStudents.length > 0 ? (
  filteredStudents.map((student) => (
      <tr key={student.id}>

  <td>
    <img
      src={
        student.photo
          ? `http://localhost/Student_Information_System/backend/uploads/${student.photo}`
          : "https://via.placeholder.com/50x50?text=No+Photo"
      }
      alt="Student"
      style={{
        width: "50px",
        height: "50px",
        objectFit: "cover",
        borderRadius: "50%",
      }}
    />
  </td>

  <td>{student.student_id}</td>
        <td>
          {student.first_name} {student.middle_name} {student.last_name}
        </td>
        <td>{student.course}</td>
        <td>{student.year_level}</td>
        <td>{student.section}</td>
        <td>
          <Link
            to={`/students/profile/${student.id}`}
            className="btn btn-info btn-sm me-2"
          >
            View
          </Link>

          <Link
            to={`/students/edit/${student.id}`}
            className="btn btn-primary btn-sm me-2"
          >
            Edit
          </Link>

          <button
  className="btn btn-danger btn-sm"
  onClick={() => deleteStudent(student.id)}
>
  Delete
</button>
        </td>
      </tr>
    ))
    ) : (
    <tr>
      <td colSpan="7" className="text-center">
        No students found.
      </td>
    </tr>
  )}
</tbody>


          </table>

        </div>
      </div>
    </>
  );
}

export default Students;
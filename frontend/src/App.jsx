import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";
import StudentProfile from "./pages/StudentProfile";
import ProtectedRoute from "./ProtectedRoute";
import Courses from "./pages/Courses";
import AddCourse from "./pages/AddCourse";
import EditCourse from "./pages/EditCourse";
import Grades from "./pages/Grades";
import AddGrade from "./pages/AddGrade";
import EditGrade from "./pages/EditGrade";
import Subjects from "./pages/Subjects";
import AddSubject from "./pages/AddSubject";
import EditSubject from "./pages/EditSubject";

function App() {
  return (
    <Routes>
  <Route path="/" element={<Login />} />

  <Route
    path="/dashboard"
    element={
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    }
  />

  <Route
    path="/students"
    element={
      <ProtectedRoute>
        <Students />
      </ProtectedRoute>
    }
  />

  <Route
    path="/students/add"
    element={
      <ProtectedRoute>
        <AddStudent />
      </ProtectedRoute>
    }
  />

  <Route
    path="/students/edit/:id"
    element={
      <ProtectedRoute>
        <EditStudent />
      </ProtectedRoute>
    }
  />

  <Route
    path="/students/profile/:id"
    element={
      <ProtectedRoute>
        <StudentProfile />
      </ProtectedRoute>
    }
  />

  <Route
  path="/courses"
  element={
    <ProtectedRoute>
      <Courses />
    </ProtectedRoute>
  }
/>

<Route
  path="/courses/add"
  element={
    <ProtectedRoute>
      <AddCourse />
    </ProtectedRoute>
  }
/>

<Route
  path="/courses/edit/:id"
  element={
    <ProtectedRoute>
      <EditCourse />
    </ProtectedRoute>
  }
/>
<Route
  path="/grades"
  element={
    <ProtectedRoute>
      <Grades />
    </ProtectedRoute>
  }
/>

<Route
  path="/grades/add"
  element={
    <ProtectedRoute>
      <AddGrade />
    </ProtectedRoute>
  }
/>

<Route
  path="/grades/edit/:id"
  element={
    <ProtectedRoute>
      <EditGrade />
    </ProtectedRoute>
  }
/>
<Route
  path="/subjects"
  element={
    <ProtectedRoute>
      <Subjects />
    </ProtectedRoute>
  }
/>

<Route
  path="/subjects/add"
  element={
    <ProtectedRoute>
      <AddSubject />
    </ProtectedRoute>
  }
/>

<Route
  path="/subjects/edit/:id"
  element={
    <ProtectedRoute>
      <EditSubject />
    </ProtectedRoute>
  }
/>

</Routes>


  );
}

export default App;
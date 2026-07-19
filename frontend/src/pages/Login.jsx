import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const response = await axios.post(
        "http://localhost/Student_Information_System/backend/api/login.php",
        {
          username,
          password,
        }
      );

      if (response.data.success) {

    localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
    );

    navigate("/dashboard");
} else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Unable to connect to the server.");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card shadow">

            <div className="card-header text-center">
              <h3>Student Information System</h3>
            </div>

            <div className="card-body">

              <div className="mb-3">
                <label>Username</label>
                <input
                  type="text"
                  className="form-control"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label>Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                className="btn btn-primary w-100"
                onClick={login}
              >
                Login
              </button>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
import "../styles/Dashboard.css";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Learning Management System</h1>

      <h2>Welcome, {user?.name || "Student"}!</h2>

      <p>Role: {user?.role || "student"}</p>

      <h3>Your Learning Dashboard</h3>

      <div style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap"
      }}>
        <div className="dashboard-card">
          <h3>Enrolled Courses</h3>
          <p>0</p>
        </div>

        <div className="dashboard-card">
          <h3>Completed Courses</h3>
          <p>0</p>
        </div>

        <div className="dashboard-card">
          <h3>Assignments</h3>
          <p>0</p>
        </div>
      </div>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;

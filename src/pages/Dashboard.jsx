import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getCurrentUser, logout, reset } from "../redux/slices/authSlice";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get state from Redux
  const { user, isAuthenticated, isLoading, isError, message } = useSelector(
    (state) => state.auth,
  );

  useEffect(() => {
    // Check if user is logged in
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    // Fetch user data if not already loaded
    if (!user) {
      dispatch(getCurrentUser());
    }

    // Cleanup
    return () => {
      dispatch(reset());
    };
  }, [isAuthenticated, user, navigate, dispatch]);

  useEffect(() => {
    // Handle errors - redirect to login on auth error
    if (isError) {
      navigate("/login");
    }
  }, [isError, navigate]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  if (isLoading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="nav-content">
          <h1 className="logo">Dashboard</h1>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        {isError && message && <div className="error-message">{message}</div>}

        {user && (
          <div className="welcome-section">
            <h2>Welcome, {user.name}! 👋</h2>
            <p className="user-email">Email: {user.email}</p>
          </div>
        )}

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <div className="card-icon">📊</div>
            <h3>Statistics</h3>
            <p>View your activity statistics</p>
            <div className="card-value">0</div>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">📝</div>
            <h3>Tasks</h3>
            <p>Manage your tasks</p>
            <div className="card-value">0</div>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">👥</div>
            <h3>Users</h3>
            <p>Total registered users</p>
            <div className="card-value">1</div>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">⚙️</div>
            <h3>Settings</h3>
            <p>Manage your preferences</p>
            <div className="card-value">-</div>
          </div>
        </div>

        <div className="recent-activity">
          <h3>Recent Activity</h3>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon">✅</div>
              <div className="activity-content">
                <p className="activity-title">Account Created</p>
                <p className="activity-time">Just now</p>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">🔐</div>
              <div className="activity-content">
                <p className="activity-title">Logged In</p>
                <p className="activity-time">Just now</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login, reset } from "../redux/slices/authSlice";
import "../styles/Auth.css";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [validationError, setValidationError] = useState("");

  // Get state from Redux
  const { user, isAuthenticated, isLoading, isError, isSuccess, message } =
    useSelector((state) => state.auth);

  useEffect(() => {
    // Debug logs
    console.log("Login useEffect triggered:", {
      isAuthenticated,
      user,
      isLoading,
      isSuccess,
      isError,
      message,
    });

    // If already authenticated, redirect to dashboard
    if (isAuthenticated && user) {
      console.log("✅ Already authenticated, redirecting to dashboard");
      navigate("/dashboard");
      return;
    }

    if (isError) {
      console.log("❌ Error occurred:", message);
      setValidationError(message);
    }

    if (isSuccess && user) {
      console.log("✅ Login successful, redirecting to dashboard");
      navigate("/dashboard");
    }

    // Cleanup
    return () => {
      dispatch(reset());
    };
  }, [user, isError, isSuccess, message, navigate, dispatch, isAuthenticated]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setValidationError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError("");

    // Validation
    if (!formData.email || !formData.password) {
      setValidationError("All fields are required");
      return;
    }

    // Dispatch login action
    const credentials = {
      email: formData.email,
      password: formData.password,
    };

    console.log("🔐 Attempting login with:", { email: credentials.email });
    dispatch(login(credentials));
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>
        <p className="auth-subtitle">Welcome back!</p>

        {(validationError || (isError && message)) && (
          <div className="error-message">{validationError || message}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              disabled={isLoading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              disabled={isLoading}
            />
          </div>

          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

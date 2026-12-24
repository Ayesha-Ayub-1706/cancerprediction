
import { useState } from "react";
import {
  Activity,
  ArrowRight,
  Eye,
  EyeOff,
  Microscope,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/accounts/register/",
        {
          username,
          email,
          password,
        }
      );

      setSuccess("Account created successfully!");

      console.log("Registration response:", response.data);

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      const data = err.response?.data;

      setError(
        data
          ? Object.values(data).flat().join(" ")
          : "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">

      <section className="login-visual">
        <nav className="brand">
          <div className="brand-icon">
            <Activity size={24} />
          </div>
          <span>OncoMetric</span>
        </nav>

        <div className="visual-content">
          <span className="eyebrow">
            <Microscope size={15} />
            YOUR ANALYTICS JOURNEY STARTS HERE
          </span>

          <h1>
            Discover
            <br />
            insights.
            <br />
            <span>Think beyond.</span>
          </h1>

          <p>
            Create your workspace to explore cancer-related
            risk factors and machine learning predictions.
          </p>
        </div>

        <div className="visual-footer">
          <span>02 — CREATE YOUR ACCOUNT</span>
          <span>BUILT ON DATA & SCIENCE</span>
        </div>
      </section>

      <section className="login-form-section">
        <div className="form-container">

          <div className="mobile-brand">
            <Activity size={22} />
            <span>OncoMetric</span>
          </div>

          <span className="form-overline">GET STARTED</span>

          <h2>Create your<br />account.</h2>

          <p className="form-description">
            Set up your personal analytical workspace.
          </p>

          <form onSubmit={handleRegister}>

            <label htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />

            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Choose a username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="registerPassword">Password</label>
            <div className="password-input">
              <input
                id="registerPassword"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <label htmlFor="confirmPassword">Confirm password</label>
            <div className="password-input">
              <input
                id="confirmPassword"
                type={showConfirm ? "text" : "password"}
                placeholder="Re-enter your password"
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirm(!showConfirm)}
                aria-label="Toggle confirm password visibility"
              >
                {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && <p className="form-error">{error}</p>}
            {success && <p className="form-success">{success}</p>}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create account"}
              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          <p className="signup-text">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>

          <div className="form-bottom">
            <span>ONCOMETRIC © 2026</span>
            <span>DATA-DRIVEN INSIGHTS</span>
          </div>

        </div>
      </section>

    </main>
  );
}

export default Register;

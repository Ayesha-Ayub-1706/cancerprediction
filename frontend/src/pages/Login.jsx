
import { useState } from "react";
import {
  Activity,
  ArrowRight,
  Eye,
  EyeOff,
  Microscope
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/accounts/login/",
        {
          username,
          password,
        }
      );

      const { access, refresh } = response.data;

      // Store JWT tokens in browser storage
      localStorage.setItem("access_token", access);
      localStorage.setItem("refresh_token", refresh);

      console.log("Login successful!");

      navigate("/dashboard");

    } catch (err) {
      if (err.response?.status === 401) {
        setError("Invalid username or password.");
      } else {
        setError(
          err.response?.data?.detail ||
          "Unable to connect to the server. Please try again."
        );
      }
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
            MACHINE LEARNING • RESEARCH
          </span>

          <h1>
            Data reveals
            <br />
            what the
            <br />
            <span>numbers</span> tell.
          </h1>

          <p>
            Explore cancer-related risk factors through
            predictive analytics and data-driven insights.
          </p>
        </div>

        <div className="visual-footer">
          <span>01 — PREDICTIVE ANALYTICS</span>
          <span>BUILT ON DATA & SCIENCE</span>
        </div>
      </section>

      <section className="login-form-section">
        <div className="form-container">

          <div className="mobile-brand">
            <Activity size={22} />
            <span>OncoMetric</span>
          </div>

          <span className="form-overline">
            WELCOME BACK
          </span>

          <h2>Sign in to<br />your workspace.</h2>

          <p className="form-description">
            Continue exploring your analytical workspace.
          </p>

          <form onSubmit={handleLogin}>

            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <div className="password-heading">
              <label htmlFor="password">Password</label>
            </div>

            <div className="password-input">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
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

            {error && <p className="form-error">{error}</p>}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          <p className="signup-text">
            New to OncoMetric? <Link to="/register">Create an account</Link>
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

export default Login;

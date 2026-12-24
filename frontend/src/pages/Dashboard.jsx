
import {
  Activity,
  LayoutDashboard,
  BrainCircuit,
  History,
  UserRound,
  LogOut,
  ArrowUpRight,
  FlaskConical,
  ChartNoAxesCombined
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useState, useEffect } from "react";
import axios from "axios";


function Dashboard() {
  const navigate = useNavigate();


const [stats, setStats] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("access_token");

      const response = await axios.get(
        "http://127.0.0.1:8000/api/predictions/stats/",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setStats(response.data);
    } catch (err) {
      setError("Unable to load dashboard statistics.");
      console.error("Dashboard stats error:", err);
    } finally {
      setLoading(false);
    }
  };

  fetchStats();
}, []);


  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/login");
  };

  return (
    <main className="dashboard-page">

      <aside className="dashboard-sidebar">

        <div className="dashboard-brand">
          <div className="brand-icon">
            <Activity size={23} />
          </div>
          <span>OncoMetric</span>
        </div>

        <p className="sidebar-label">WORKSPACE</p>

        <nav className="sidebar-nav">

          <button className="sidebar-link" onClick={() => navigate("/history")}>
            <History size={19} />
            <span>Prediction History</span>
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/predict")}
          >
            <BrainCircuit size={19} />
            <span>New Prediction</span>
          </button>

        </nav>

        <div className="sidebar-bottom">

          <p className="sidebar-label">ACCOUNT</p>

          <button className="sidebar-link" onClick={() => navigate("/profile")}>
            <UserRound size={19} />
            <span>My Profile</span>
          </button>

          <button className="sidebar-link logout-link" onClick={handleLogout}>
            <LogOut size={19} />
            <span>Sign out</span>
          </button>

          <div className="sidebar-version">
            ONCOMETRIC · VERSION 1.0
          </div>

        </div>

      </aside>

      <section className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <span className="dashboard-overline">
              YOUR ANALYTICS WORKSPACE
            </span>
            <h1>Overview</h1>
          </div>

          <div className="dashboard-user">
            <div className="user-avatar">U</div>
            <span>My Workspace</span>
          </div>
        </header>

        <section className="dashboard-welcome">
          <div className="welcome-content">
            <span className="welcome-eyebrow">
              <FlaskConical size={15} />
              PREDICTIVE ANALYTICS
            </span>

            <h2>
              Turn data into<br />
              <span>meaningful insights.</span>
            </h2>

            <p>
              Explore cancer-related risk factors and generate
              machine learning predictions using OncoMetric.
            </p>

            <button
              className="welcome-button"
              onClick={() => navigate("/predict")}
            >
              Generate a prediction
              <ArrowUpRight size={18} />
            </button>
          </div>

          <div className="welcome-decoration">
            <div className="decoration-circle circle-one"></div>
            <div className="decoration-circle circle-two"></div>
            <div className="decoration-center">
              <ChartNoAxesCombined size={48} />
            </div>
            <span>DATA · MODEL · INSIGHT</span>
          </div>
        </section>

        <div className="section-heading">
          <div>
            <span className="dashboard-overline">AT A GLANCE</span>
            <h2>Workspace summary</h2>
          </div>
        </div>

        
        <section className="dashboard-cards">

          <article className="overview-card">
            <div className="card-icon">
              <BrainCircuit size={21} />
            </div>
            <p>Total predictions</p>
            <h3>
              {loading ? "..." : stats ? stats.total_predictions : "--"}
            </h3>
            <span>
              {error || "Successfully generated predictions"}
            </span>
          </article>

          <article className="overview-card">
            <div className="card-icon">
              <ChartNoAxesCombined size={21} />
            </div>
            <p>Prediction model</p>
            <h3 className="model-name">
              {stats?.model_name || (loading ? "..." : "--")}
            </h3>
            <span>
              R² Score: {stats ? `${stats.r2_score}%` : "--"}
            </span>
          </article>

          <article className="overview-card">
            <div className="card-icon">
              <FlaskConical size={21} />
            </div>
            <p>Input factors</p>
            <h3>{stats ? String(stats.input_factors).padStart(2, "0") : "--"}</h3>
            <span>Risk-related dataset features</span>
          </article>

          <article className="overview-card">
            <div className="card-icon">
              <Activity size={21} />
            </div>
            <p>Test samples</p>
            <h3>
              {stats ? stats.test_samples.toLocaleString("en-IN") : "--"}
            </h3>
            <span>Samples used for model evaluation</span>
          </article>

        </section>


        <section className="dashboard-note">
          <div className="note-icon">
            <Activity size={20} />
          </div>
          <div>
            <h3>About OncoMetric</h3>
            <p>
              This application explores numerical patterns in
              cancer-related risk factors using a machine learning
              model. Its predictions are experimental dataset scores,
              not medical diagnoses or clinically validated assessments.
            </p>
          </div>
        </section>

      </section>

    </main>
  );
}

export default Dashboard;

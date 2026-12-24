
import { useState } from "react";
import {
  Activity,
  LayoutDashboard,
  BrainCircuit,
  History,
  UserRound,
  LogOut,
  ArrowLeft,
  ArrowRight,
  FlaskConical,
  ChartNoAxesCombined,
  Sparkles
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const initialValues = {
  Smoking: 5,
  Genetic_Risk: 5,
  Air_Pollution: 5,
  Alcohol_Use: 5,
  Obesity_Level: 5
};

const factors = [
  {
    name: "Smoking",
    description: "Smoking-related input value",
    key: "Smoking"
  },
  {
    name: "Genetic Risk",
    description: "Genetic risk input value",
    key: "Genetic_Risk"
  },
  {
    name: "Air Pollution",
    description: "Air pollution input value",
    key: "Air_Pollution"
  },
  {
    name: "Alcohol Use",
    description: "Alcohol use input value",
    key: "Alcohol_Use"
  },
  {
    name: "Obesity Level",
    description: "Obesity-related input value",
    key: "Obesity_Level"
  }
];

function Predict() {
  const navigate = useNavigate();

  const [values, setValues] = useState(initialValues);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (key, value) => {
    setValues((previous) => ({
      ...previous,
      [key]: value
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/login");
  };

  const handlePrediction = async (e) => {
    e.preventDefault();

    setError("");
    setResult(null);

    const token = localStorage.getItem("access_token");

    if (!token) {
      navigate("/login");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/predictions/predict/",
        values,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setResult(response.data.predicted_severity_score);

    } catch (err) {
      if (err.response?.status === 401) {
        setError("Your session has expired. Please sign in again.");
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
      } else if (err.response?.data?.errors) {
        setError(
          Object.values(err.response.data.errors).flat().join(" ")
        );
      } else {
        setError(
          err.response?.data?.detail ||
          "Unable to generate prediction. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setValues(initialValues);
    setResult(null);
    setError("");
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

          <button
            className="sidebar-link"
            onClick={() => navigate("/dashboard")}
          >
            <LayoutDashboard size={19} />
            <span>Overview</span>
          </button>

          <button className="sidebar-link active">
            <BrainCircuit size={19} />
            <span>New Prediction</span>
          </button>

          <button className="sidebar-link">
            <History size={19} />
            <span>Prediction History</span>
          </button>

        </nav>

        <div className="sidebar-bottom">

          <p className="sidebar-label">ACCOUNT</p>

          <button className="sidebar-link">
            <UserRound size={19} />
            <span>My Profile</span>
          </button>

          <button
            className="sidebar-link logout-link"
            onClick={handleLogout}
          >
            <LogOut size={19} />
            <span>Sign out</span>
          </button>

          <div className="sidebar-version">
            ONCOMETRIC · VERSION 1.0
          </div>

        </div>

      </aside>

      <section className="prediction-main">

        <header className="prediction-header">

          <div>
            <button
              className="back-button"
              onClick={() => navigate("/dashboard")}
            >
              <ArrowLeft size={16} />
              Back to overview
            </button>

            <span className="dashboard-overline">
              MACHINE LEARNING WORKSPACE
            </span>

            <h1>New Prediction</h1>

            <p>
              Enter the five input factors to generate a model prediction.
            </p>
          </div>

          <div className="prediction-header-icon">
            <BrainCircuit size={27} />
          </div>

        </header>

        <section className="prediction-performance">

          <div className="performance-icon">
            <ChartNoAxesCombined size={24} />
          </div>

          <div className="performance-content">
            <span>MODEL PERFORMANCE · R² SCORE</span>
            <h2>78.53%</h2>
            <p>
              Evaluated performance on the model's test dataset.
            </p>
          </div>

          <div className="performance-model">
            <span>MODEL USED</span>
            <strong>Linear Regression</strong>
          </div>

        </section>

        <div className="prediction-grid">

          <section className="prediction-form-card">

            <div className="prediction-card-heading">
              <div>
                <span className="dashboard-overline">
                  INPUT PARAMETERS
                </span>
                <h2>Risk factor details</h2>
                <p>
                  Provide values between 0 and 10 for each factor.
                </p>
              </div>

              <div className="form-card-icon">
                <FlaskConical size={22} />
              </div>
            </div>

            <form onSubmit={handlePrediction}>

              <div className="factor-list">

                {factors.map((factor, index) => (
                  <div className="factor-item" key={factor.key}>

                    <div className="factor-heading">
                      <div>
                        <label htmlFor={factor.key}>
                          <span className="factor-number">
                            0{index + 1}
                          </span>
                          {factor.name}
                        </label>

                        <p>{factor.description}</p>
                      </div>

                      <span className="factor-value">
                        {Number(values[factor.key]).toFixed(1)}
                      </span>
                    </div>

                    <input
                      id={factor.key}
                      type="range"
                      min="0"
                      max="10"
                      step="0.1"
                      value={values[factor.key]}
                      onChange={(e) =>
                        handleChange(factor.key, Number(e.target.value))
                      }
                    />

                    <div className="range-labels">
                      <span>0.0</span>
                      <span>10.0</span>
                    </div>

                  </div>
                ))}

              </div>

              {error && (
                <p className="form-error prediction-message">
                  {error}
                </p>
              )}

              <div className="prediction-actions">

                <button
                  type="button"
                  className="reset-button"
                  onClick={handleReset}
                >
                  Reset values
                </button>

                <button
                  type="submit"
                  className="login-button prediction-submit"
                  disabled={loading}
                >
                  {loading ? "Generating..." : "Generate Prediction"}
                  {!loading && <ArrowRight size={18} />}
                </button>

              </div>

            </form>

          </section>

          <aside className="prediction-result-card">

            <div className="result-top">
              <div className="result-icon">
                <Sparkles size={23} />
              </div>

              <span>MODEL OUTPUT</span>
            </div>

            {result !== null ? (
              <div className="result-content">

                <p className="result-caption">
                  Predicted severity score
                </p>

                <h2 className="result-score">
                  {Number(result).toFixed(2)}
                </h2>

                <div className="result-divider"></div>

                <p className="result-success">
                  <Activity size={16} />
                  Prediction generated successfully
                </p>

                <p className="result-description">
                  This is the numerical score predicted by your
                  Linear Regression model for the supplied inputs.
                </p>

              </div>
            ) : (
              <div className="result-empty">

                <div className="result-empty-icon">
                  <ChartNoAxesCombined size={35} />
                </div>

                <h3>Your result will appear here.</h3>

                <p>
                  Enter the five input values and generate a prediction
                  to view your model's output.
                </p>

              </div>
            )}

            <div className="result-footer">
              <span>MODEL</span>
              <strong>Linear Regression</strong>
            </div>

          </aside>

        </div>

        <section className="prediction-disclaimer">
          <Activity size={19} />

          <p>
            <strong>Research and educational use only.</strong>
            {" "}The predicted score is based on patterns in the
            training dataset. It is not a medical diagnosis,
            clinical risk assessment, or substitute for professional
            medical advice.
          </p>
        </section>

      </section>

    </main>
  );
}

export default Predict;

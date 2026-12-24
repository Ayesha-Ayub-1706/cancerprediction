import { useEffect, useState } from "react";
import axios from "axios";
import {
  History,
  ArrowLeft,
  LoaderCircle,
  AlertCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function PredictionHistory() {
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem("access_token");

        const response = await axios.get(
          "http://127.0.0.1:8000/api/predictions/history/",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setHistory(response.data.history);
      } catch (err) {
        setError("Unable to load prediction history.");
        console.error("History error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <main className="history-page">
      <header className="history-header">
        <button
          className="history-back-button"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={18} />
          Back to Overview
        </button>

        <span className="dashboard-overline">
          YOUR ANALYTICS WORKSPACE
        </span>

        <h1>Prediction History</h1>
        <p>
          Review the predictions you have previously generated.
        </p>
      </header>

      <section className="history-content">
        <div className="history-title">
          <div>
            <History size={21} />
            <h2>Previous predictions</h2>
          </div>
          <span>{history.length} records</span>
        </div>

        {loading ? (
          <div className="history-message">
            <LoaderCircle className="loading-icon" size={24} />
            Loading prediction history...
          </div>
        ) : error ? (
          <div className="history-message error-message">
            <AlertCircle size={20} />
            {error}
          </div>
        ) : history.length === 0 ? (
          <div className="history-empty">
            <History size={35} />
            <h3>No predictions yet</h3>
            <p>Your generated predictions will appear here.</p>
            <button onClick={() => navigate("/predict")}>
              Generate your first prediction
            </button>
          </div>
        ) : (
          <div className="history-table-wrapper">
            <table className="history-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Smoking</th>
                  <th>Genetic Risk</th>
                  <th>Air Pollution</th>
                  <th>Alcohol Use</th>
                  <th>Obesity</th>
                  <th>Predicted Score</th>
                </tr>
              </thead>

              <tbody>
                {history.map((item) => (
                  <tr key={item.id}>
                    <td>
                      {new Date(item.created_at).toLocaleDateString("en-IN")}
                    </td>
                    <td>{item.Smoking}</td>
                    <td>{item.Genetic_Risk}</td>
                    <td>{item.Air_Pollution}</td>
                    <td>{item.Alcohol_Use}</td>
                    <td>{item.Obesity_Level}</td>
                    <td className="history-score">
                      {Number(item.predicted_severity_score).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default PredictionHistory;

import { useEffect, useState } from "react";
import axios from "axios";
import { UserRound, ArrowLeft, Mail, AtSign, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("access_token");

        const response = await axios.get(
          "http://127.0.0.1:8000/api/accounts/profile/",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setProfile(response.data.profile);
      } catch (err) {
        setError("Unable to load account details.");
        console.error(err);
      }
    };

    fetchProfile();
  }, []);

  return (
    <main className="profile-page">
      <button
        className="history-back-button"
        onClick={() => navigate("/dashboard")}
      >
        <ArrowLeft size={16} />
        Back to Overview
      </button>

      <div className="profile-heading">
        <span className="dashboard-overline">ACCOUNT SETTINGS</span>
        <h1>My Profile</h1>
        <p>Your registered account information.</p>
      </div>

      {error && <p className="profile-error">{error}</p>}

      {profile && (
        <section className="profile-card">
          <div className="profile-identity">
            <div className="profile-avatar">
              <UserRound size={25} />
            </div>
            <div>
              <h2>
                {[profile.first_name, profile.last_name]
                  .filter(Boolean)
                  .join(" ") || profile.username}
              </h2>
              <span>OncoMetric Member</span>
            </div>
          </div>

          <div className="profile-divider" />

          <div className="profile-details">
            <div className="profile-detail">
              <User size={17} />
              <div>
                <span>Username</span>
                <strong>{profile.username || "Not provided"}</strong>
              </div>
            </div>

            <div className="profile-detail">
              <Mail size={17} />
              <div>
                <span>Email Address</span>
                <strong>{profile.email || "Not provided"}</strong>
              </div>
            </div>

            <div className="profile-detail">
              <AtSign size={17} />
              <div>
                <span>First Name</span>
                <strong>{profile.first_name || "Not provided"}</strong>
              </div>
            </div>

            <div className="profile-detail">
              <User size={17} />
              <div>
                <span>Last Name</span>
                <strong>{profile.last_name || "Not provided"}</strong>
              </div>
            </div>
          </div>

          <p className="profile-footnote">
            Your account information is displayed as registered.
          </p>
        </section>
      )}
    </main>
  );
}

export default Profile;

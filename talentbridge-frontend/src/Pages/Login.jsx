import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    let user = null;

    if (email === "admin@talentbridge.com" && password === "admin123") {
      user = {
        email,
        name: "Administrator",
        role: "admin",
        dashboard: "/admin-dashboard",
        photo: "",
      };
    } else if (email === "hibacompany@gmail.com" && password === "company123") {
      user = {
        email,
        name: "Hiba Company",
        role: "company",
        dashboard: "/company-dashboard",
        photo: localStorage.getItem("companyProfilePhoto") || "",
      };
    } else if (email === "hiba@gmail.com" && password === "hiba123") {
      user = {
        email,
        name: "Hiba",
        role: "jobSeeker",
        dashboard: "/job-seeker-dashboard",
        photo: localStorage.getItem("jobSeekerProfilePhoto") || "",
      };
    }

    if (user) {
      localStorage.setItem("talentBridgeUser", JSON.stringify(user));
      window.dispatchEvent(new Event("authChanged"));
      navigate(user.dashboard);
    } else {
      setError("Invalid email address or password.");
    }
  };

  return (
    <div className="loginPage">
      {/* Left welcome section */}
      <div className="loginWelcome">
        <div className="welcomeContent">
          <h2>
            Where Talent
            <br />
            Meets <span>Opportunity.</span>
          </h2>

          <p>
            Whether you're searching for your next career opportunity or looking
            for the right people to grow your business, TalentBridge brings you
            together.
          </p>
        </div>

        <div className="loginBenefits">
          <div className="loginBenefit">
            <span>⌕</span>
            <p>Discover Opportunities</p>
          </div>

          <div className="loginBenefit">
            <span>♟</span>
            <p>Find the Right Talent</p>
          </div>

          <div className="loginBenefit">
            <span>↔</span>
            <p>Connect & Grow</p>
          </div>
        </div>
      </div>

      {/* Right login section */}
      <div className="loginFormSection">
        <div className="loginCard">
          <h1>
            Talent<span>Bridge</span>
          </h1>

          <h2>Welcome Back!</h2>

          <p className="loginSubtitle">Log in to access your account</p>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="loginOptions">
              <label>
                <input type="checkbox" />
                Remember Me
              </label>

              <a href="/forgot-password">Forgot Password?</a>
            </div>
            {error && <p className="loginError">{error}</p>}
            <button type="submit" className="loginButton">
              Login
            </button>
          </form>

          <p className="registerPrompt">
            Don't have an account?
            <a href="/#join"> Join Now </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;

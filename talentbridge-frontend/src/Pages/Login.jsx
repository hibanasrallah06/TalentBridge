

function Login() {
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
            Whether you're searching for your next career opportunity or
            looking for the right people to grow your business, TalentBridge
            brings you together.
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

          <p className="loginSubtitle">
            Log in to access your account
          </p>

          <form>
            <input type="email" placeholder="Email Address" />

            <input type="password" placeholder="Password" />

            <div className="loginOptions">
              <label>
                <input type="checkbox" />
                Remember Me
              </label>

              <a href="/forgot-password">Forgot Password?</a>
            </div>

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

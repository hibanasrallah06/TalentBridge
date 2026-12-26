import { useState, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("talentBridgeUser"));
    } catch {
      return null;
    }
  });

  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const updateUser = () => {
      try {
        setUser(JSON.parse(localStorage.getItem("talentBridgeUser")));
      } catch {
        setUser(null);
      }
    };

    window.addEventListener("authChanged", updateUser);

    return () => {
      window.removeEventListener("authChanged", updateUser);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("talentBridgeUser");

    setUser(null);
    setShowDropdown(false);

    navigate("/");
  };

  const handleDashboard = () => {
    setShowDropdown(false);
    navigate(user.dashboard);
  };

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Browse Jobs", path: "/jobs" },
    { name: "Job Seekers", path: "/job-seekers" },
  ];

  return (
    <div className="containerAll">
      <p className="companytitle">
        Talent<span className="anothercolor">Bridge</span>
      </p>

      <nav className="navbar">
        <div className="containerNav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "navlist active" : "navlist"
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </nav>

      <div className="containerButtons">
        {!user ? (
          <>
            <Link to="/login" className="btnLogin">
              Login
            </Link>

            <a href="/#join" className="btnJoin">
              Join
            </a>
          </>
        ) : (
          <div className="navbarUser">
            <button
              type="button"
              className="navbarUserButton"
              onClick={() => setShowDropdown((prev) => !prev)}
            >
              {user.photo ? (
                <img
                  src={user.photo}
                  alt="Profile"
                  className="navbarUserPhoto"
                />
              ) : (
                <div className="navbarUserInitial">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
              )}

              <span className="navbarUserName">{user.name}</span>

              <span className={`dropdownArrow ${showDropdown ? "open" : ""}`}>
                ▾
              </span>
            </button>

            {showDropdown && (
              <div className="navbarDropdown">
                <div className="dropdownUserInfo">
                  <strong>{user.name}</strong>
                  <span>
                    {user.role === "company"
                      ? "Company Account"
                      : "Job Seeker Account"}
                  </span>
                </div>

                <button onClick={handleDashboard}>
                  <span>▣</span>
                  {user.role === "company"
                    ? "Company Dashboard"
                    : "My Dashboard"}
                </button>

                <button onClick={handleLogout} className="dropdownLogout">
                  <span>↪</span>
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
import { NavLink, Link } from "react-router-dom";

function Navbar() {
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
        <Link to="/login" className="btnLogin">
          Login
        </Link>
        <a href="/#join" className="btnJoin">
          {" "}
          Join{" "}
        </a>
      </div>
    </div>
  );
}

export default Navbar;

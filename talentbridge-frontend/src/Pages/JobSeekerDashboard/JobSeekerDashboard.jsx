import { useState } from "react";
import { NavLink } from "react-router-dom";
import JobSeekerOverview from "./JobSeekerOverview";
import JobSeekerProfile from "./JobSeekerProfile";

function JobSeekerDashboard() {
  const [activeSection, setActiveSection] = useState("Overview");
  const handleNavigate = (section) => {
    setActiveSection(section);
  };

  const menuItems = [
    {
      title: "Overview",
      icon: "⌂",
      heading: "Welcome back, Job Seeker!",
      description: "Here's an overview of your career journey.",
    },
    {
      title: "My Profile",
      icon: "◉",
      heading: "My Profile",
      description:
        "Manage your professional information and showcase your skills.",
    },
    {
      title: "My Applications",
      icon: "▤",
      heading: "My Applications",
      description: "Track and manage the jobs you've applied for.",
    },
    {
      title: "Saved Jobs",
      icon: "☆",
      heading: "Saved Jobs",
      description: "Keep track of opportunities you're interested in.",
    },
    {
      title: "Meeting Requests",
      icon: "▦",
      heading: "Meeting Requests",
      description: "Manage your meetings with companies.",
    },
    {
      title: "Account Settings",
      icon: "⚙",
      heading: "Account Settings",
      description: "Manage your account preferences and security.",
    },
  ];

  return (
    <div className="companyDashboard jobSeekerDashboard">
      <aside className="dashboardSidebar">
        <div className="dashboardLogo">
          <h2>
            Talent<span>Bridge</span>
          </h2>
          <p>Job Seeker Portal</p>
        </div>

        <div className="dashboardMenu">
          <p className="dashboardMenuLabel">MAIN MENU</p>

          {menuItems.map((item) => (
            <button
              key={item.title}
              className={`dashboardMenuItem ${
                activeSection === item.title ? "active" : ""
              }`}
              onClick={() => setActiveSection(item.title)}
            >
              <span>{item.icon}</span>
              {item.title}
            </button>
          ))}
        </div>

        <div className="dashboardSidebarBottom">
          <div className="companySidebarInfo">
            <div className="companySidebarAvatar">J</div>
            <div>
              <h4>Job Seeker Name</h4>
              <p>Job Seeker Account</p>
            </div>
          </div>

          <NavLink to="/" className="dashboardLogout">
            ← Back to Website
          </NavLink>
        </div>
      </aside>

      <main className="dashboardMain">
        <header className="dashboardTopbar">
          <div>
            <h1>
              {menuItems.find((item) => item.title === activeSection)?.heading}
            </h1>
            <p>
              {
                menuItems.find((item) => item.title === activeSection)
                  ?.description
              }
            </p>
          </div>
        </header>

        <div className="dashboardContent">
          {activeSection === "Overview" && (
            <JobSeekerOverview onNavigate={handleNavigate} />
          )}
          {activeSection === "My Profile" && <JobSeekerProfile />}
          {activeSection !== "Overview" || "My Profile" && (
            <div>
              <h2>{activeSection}</h2>
              <p>This section will be developed next.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default JobSeekerDashboard;

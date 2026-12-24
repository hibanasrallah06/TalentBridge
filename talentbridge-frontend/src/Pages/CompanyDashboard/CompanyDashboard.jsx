import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import DashboardOverview from "./DashboardOverview";
import ManageJobs from "./ManageJobs";
import Applications from "./Applications";
import MeetingRequests from "./MeetingRequests";
import CompanyProfile from "./CompanyProfile";

function CompanyDashboard() {
  const location = useLocation();

  const [activeSection, setActiveSection] = useState(
    location.state?.section || "Overview",
  );

  useEffect(() => {
    if (location.state?.section) {
      setActiveSection(location.state.section);
    }
  }, [location.state]);

  const menuItems = [
    {
      title: "Overview",
      icon: "⌂",
      heading: "Welcome back, Company Name!",
      description: "Here's what's happening with your recruitment activities.",
    },

    {
      title: "Manage Jobs",
      icon: "▣",
      heading: "Manage Job Posts",
      description: "Create, update, and manage your company's opportunities.",
    },
    {
      title: "Applications",
      icon: "▤",
      heading: "Applications",
      description: "Manage and review candidates who applied to your jobs.",
    },
    {
      title: "Meeting Requests",
      icon: "▦",
      heading: "Meeting Requests",
      description: "Review and manage meeting requests from candidates.",
    },
    {
      title: "Company Profile",
      icon: "◉",
      heading: "Company Profile",
      description: "Manage your company's information and public profile.",
    },
  ];

  return (
    <div className="companyDashboard">
      <aside className="dashboardSidebar">
        <div className="dashboardLogo">
          <h2>
            Talent<span>Bridge</span>
          </h2>
          <p>Company Portal</p>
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
            <div className="companySidebarAvatar">C</div>
            <div>
              <h4>Company Name</h4>
              <p>Company Account</p>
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
              {menuItems.find((item) => item.title === activeSection)
                ?.heading || activeSection}
            </h1>

            <p>
              {menuItems.find((item) => item.title === activeSection)
                ?.description ||
                "Welcome to your TalentBridge company workspace."}
            </p>
          </div>
        </header>

        <div className="dashboardContent">
          {activeSection === "Overview" && <DashboardOverview />}

          {activeSection === "Manage Jobs" && <ManageJobs />}

          {activeSection === "Applications" && <Applications />}

          {activeSection === "Meeting Requests" && <MeetingRequests />}

          {activeSection === "Company Profile" && <CompanyProfile />}

          {![
            "Overview",
            "Manage Jobs",
            "Applications",
            "Meeting Requests",
            "Company Profile",
          ].includes(activeSection) && (
            <div>
              <h2>{activeSection}</h2>
              <p>
                Your {activeSection.toLowerCase()} section will appear here.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default CompanyDashboard;

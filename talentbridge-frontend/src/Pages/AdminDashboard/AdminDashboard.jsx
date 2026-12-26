import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import AdminOverview from "./AdminOverview";
import CompanyManagement from "./CompanyManagement";
import JobSeekerManagement from "./JobSeekerManagement";
import JobManagement from "./JobManagement";
import ApplicationManagement from "./ApplicationManagement";
import MeetingRequestsManagement from "./MeetingRequestsManagement";
import ReportsAnalytics from "./ReportsAnalytics";
import AdminSettings from "./AdminSettings";

function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("Overview");

  const menuItems = [
    {
      title: "Overview",
      icon: "⌂",
      heading: "Admin Dashboard",
      description: "Monitor and manage your TalentBridge platform.",
    },
    {
      title: "Companies",
      icon: "▣",
      heading: "Companies",
      description: "Manage registered companies and their accounts.",
    },
    {
      title: "Job Seekers",
      icon: "♙",
      heading: "Job Seekers",
      description: "View and manage registered job seekers.",
    },
    {
      title: "Job Management",
      icon: "▤",
      heading: "Job Management",
      description: "Review and manage job postings.",
    },
    {
      title: "Applications",
      icon: "▧",
      heading: "Applications",
      description: "Monitor applications across the platform.",
    },
    {
      title: "Meeting Requests",
      icon: "▦",
      heading: "Meeting Requests",
      description: "Monitor meetings between companies and candidates.",
    },
    {
      title: "Reports & Analytics",
      icon: "▥",
      heading: "Reports & Analytics",
      description: "Explore platform activity and performance.",
    },
    {
      title: "Account Settings",
      icon: "⚙",
      heading: "Account Settings",
      description: "Manage your administrator account.",
    },
  ];

  const currentItem = menuItems.find((item) => item.title === activeSection);

  const [adminProfileImage, setAdminProfileImage] = useState(
    () => localStorage.getItem("adminProfileImage") || "",
  );

  const [adminName, setAdminName] = useState(() => {
    const savedSettings = JSON.parse(
      localStorage.getItem("adminSettings") || "{}",
    );

    return savedSettings.name || "Administrator";
  });

  useEffect(() => {
  const updateAdminProfile = () => {
    const savedSettings = JSON.parse(
      localStorage.getItem("adminSettings") || "{}"
    );

    setAdminName(savedSettings.name || "Administrator");
    setAdminProfileImage(
      localStorage.getItem("adminProfileImage") || ""
    );
  };

  window.addEventListener("adminProfileUpdated", updateAdminProfile);

  return () => {
    window.removeEventListener("adminProfileUpdated", updateAdminProfile);
  };
}, []);

  return (
    <div className="companyDashboard adminDashboard">
      <aside className="dashboardSidebar">
        <div className="dashboardLogo">
          <h2>
            Talent<span>Bridge</span>
          </h2>
          <p>Administration Portal</p>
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
            <div className="companySidebarAvatar adminAvatar">
              {adminProfileImage ? (
                <img src={adminProfileImage} alt="Admin" />
              ) : (
                adminName.charAt(0).toUpperCase()
              )}
            </div>

            <div>
              <h4>{adminName}</h4>
              <p>Admin Account</p>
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
            <h1>{currentItem?.heading}</h1>
            <p>{currentItem?.description}</p>
          </div>
        </header>
        <div className="dashboardContent">
          {activeSection === "Overview" && <AdminOverview />}

          {activeSection === "Companies" && <CompanyManagement />}

          {activeSection === "Job Seekers" && <JobSeekerManagement />}

          {activeSection === "Job Management" && <JobManagement />}

          {activeSection === "Applications" && <ApplicationManagement />}

          {activeSection === "Meeting Requests" && (
            <MeetingRequestsManagement />
          )}
          {activeSection === "Reports & Analytics" && <ReportsAnalytics />}

          {activeSection === "Account Settings" && <AdminSettings />}
          {![
            "Overview",
            "Companies",
            "Job Seekers",
            "Job Management",
            "Applications",
            "Meeting Requests",
            "Reports & Analytics",
            "Account Settings",
          ].includes(activeSection) && (
            <div className="adminComingSoon">
              <h2>{activeSection}</h2>
              <p>This management section will be developed next.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;

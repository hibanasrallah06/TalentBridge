import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Footer from "./Components/Footer";
import Login from "./Pages/Login";
import JoinGraduate from "./Pages/JoinGraduate";
import JoinCompany from "./Pages/JoinCompany";
import BrowseJobs from "./Pages/BrowseJobs";
import JobDetails from "./Pages/JobDetails";
import JobSeekers from "./Pages/JobSeekers";
import CandidateProfile from "./Pages/CompanyDashboard/CandidateProfile";
import CompanyDashboard from "./Pages/CompanyDashboard/CompanyDashboard";
import CompanyPublicProfile from "./Pages/CompanyPublicProfile";
import JobSeekerDashboard from "./Pages/JobSeekerDashboard/JobSeekerDashboard";
import AdminDashboard from "./Pages/AdminDashboard/AdminDashboard";

function App() {
  const location = useLocation();

  const isDashboard =
    location.pathname.startsWith("/company-dashboard") ||
    location.pathname.startsWith("/job-seeker-dashboard") ||
    location.pathname.startsWith("/admin-dashboard");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname === "/" && location.hash === "#join") {
      const joinSection = document.getElementById("join");

      if (joinSection) {
        joinSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  }, [location.pathname, location.hash]);

  return (
    <>
      {!isDashboard && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/join/graduate" element={<JoinGraduate />} />
        <Route path="/join/company" element={<JoinCompany />} />
        <Route path="/jobs" element={<BrowseJobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/job-seekers" element={<JobSeekers />} />
        <Route path="/job-seekers/:id" element={<CandidateProfile />} />
        <Route path="/company-dashboard" element={<CompanyDashboard />} />
        <Route path="/company/:id" element={<CompanyPublicProfile />} />
        <Route path="/job-seeker-dashboard" element={<JobSeekerDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>

      {!isDashboard && <Footer />}
    </>
  );
}

export default App;

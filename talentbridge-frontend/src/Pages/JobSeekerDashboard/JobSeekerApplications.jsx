
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function JobSeekerApplications() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([
    {
      id: 1,
      position: "Frontend Developer",
      company: "Tech Solutions",
      location: "Beirut, Lebanon",
      date: "Dec 20, 2026",
      status: "Under Review",
      jobId: 1,
    },
    {
      id: 2,
      position: "UI/UX Designer",
      company: "Creative Studio",
      location: "Remote",
      date: "Dec 18, 2026",
      status: "Shortlisted",
      jobId: 2,
    },
    {
      id: 3,
      position: "Software Engineer",
      company: "Digital Systems",
      location: "Tyre, Lebanon",
      date: "Dec 15, 2026",
      status: "Rejected",
      jobId: 3,
    },
    {
      id: 4,
      position: "Junior Web Developer",
      company: "Future Tech",
      location: "Beirut, Lebanon",
      date: "Dec 10, 2026",
      status: "Pending",
      jobId: 4,
    },
  ]);

  const handleWithdraw = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to withdraw this application?"
    );

    if (confirmed) {
      setApplications((prev) =>
        prev.filter((application) => application.id !== id)
      );
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Under Review":
        return "underReview";
      case "Shortlisted":
        return "shortlisted";
      case "Rejected":
        return "rejected";
      case "Pending":
        return "pending";
      default:
        return "";
    }
  };

  const underReview = applications.filter(
    (app) => app.status === "Under Review"
  ).length;

  const shortlisted = applications.filter(
    (app) => app.status === "Shortlisted"
  ).length;

  const rejected = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  return (
    <div className="jobApplicationsPage">

      {/* Statistics */}
      <div className="applicationsStats">

        <div className="applicationStatCard">
          <div className="applicationStatIcon purple">▤</div>
          <div>
            <p>Total Applications</p>
            <h2>{applications.length}</h2>
          </div>
        </div>

        <div className="applicationStatCard">
          <div className="applicationStatIcon orange">◷</div>
          <div>
            <p>Under Review</p>
            <h2>{underReview}</h2>
          </div>
        </div>

        <div className="applicationStatCard">
          <div className="applicationStatIcon green">✓</div>
          <div>
            <p>Shortlisted</p>
            <h2>{shortlisted}</h2>
          </div>
        </div>

        <div className="applicationStatCard">
          <div className="applicationStatIcon red">×</div>
          <div>
            <p>Rejected</p>
            <h2>{rejected}</h2>
          </div>
        </div>

      </div>

      {/* Applications Table */}
      <div className="applicationsTableSection">

        <div className="applicationsTableHeader">
          <div>
            <h3>My Applications</h3>
            <p>Track the progress of your job applications.</p>
          </div>

          <button
            className="browseJobsBtn"
            onClick={() => navigate("/jobs")}
          >
            Browse More Jobs
          </button>
        </div>

        {applications.length === 0 ? (
          <div className="emptyApplications">
            <h3>No Applications Yet</h3>
            <p>
              You haven't applied for any jobs yet.
              Start exploring opportunities!
            </p>
            <button
              className="browseJobsBtn"
              onClick={() => navigate("/jobs")}
            >
              Browse Jobs
            </button>
          </div>
        ) : (
          <div className="applicationsTableWrapper">
            <table className="applicationsTable">
              <thead>
                <tr>
                  <th>Job Position</th>
                  <th>Company</th>
                  <th>Location</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td>
                      <strong>{app.position}</strong>
                    </td>

                    <td>{app.company}</td>

                    <td>{app.location}</td>

                    <td>{app.date}</td>

                    <td>
                      <span
                        className={`applicationStatus ${getStatusClass(
                          app.status
                        )}`}
                      >
                        {app.status}
                      </span>
                    </td>

                    <td>
                      <div className="applicationActions">
                        <button
                          className="viewApplicationBtn"
                          onClick={() => navigate(`/jobs/${app.jobId}`)}
                        >
                          View
                        </button>

                        {app.status !== "Rejected" && (
                          <button
                            className="withdrawApplicationBtn"
                            onClick={() => handleWithdraw(app.id)}
                          >
                            Withdraw
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}

export default JobSeekerApplications;

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Applications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([
    {
      id: 1,
      candidateId: 1,
      name: "Sophia Williams",
      job: "Frontend Developer",
      email: "sophia@example.com",
      date: "2026-12-19",
      status: "Pending",
    },
    {
      id: 2,
      candidateId: 2,
      name: "Daniel Smith",
      job: "Frontend Developer",
      email: "daniel@example.com",
      date: "2026-12-18",
      status: "Under Review",
    },
    {
      id: 3,
      candidateId: 3,
      name: "Emma Johnson",
      job: "Graphic Designer",
      email: "emma@example.com",
      date: "2026-12-17",
      status: "Accepted",
    },
    {
      id: 4,
      candidateId: 4,
      name: "Michael Brown",
      job: "Marketing Specialist",
      email: "michael@example.com",
      date: "2026-12-16",
      status: "Rejected",
    },
  ]);

  const handleStatusChange = (id, newStatus) => {
    setApplications((prevApplications) =>
      prevApplications.map((app) =>
        app.id === id ? { ...app, status: newStatus } : app,
      ),
    );
  };

  return (
    <div className="applicationsPage">
      <div className="applicationStats">
        <div className="applicationStatCard">
          <h3>Total Applications</h3>
          <span>{applications.length}</span>
        </div>

        <div className="applicationStatCard">
          <h3>Pending</h3>
          <span>
            {applications.filter((app) => app.status === "Pending").length}
          </span>
        </div>

        <div className="applicationStatCard">
          <h3>Under Review</h3>
          <span>
            {applications.filter((app) => app.status === "Under Review").length}
          </span>
        </div>

        <div className="applicationStatCard">
          <h3>Accepted</h3>
          <span>
            {applications.filter((app) => app.status === "Accepted").length}
          </span>
        </div>

        <div className="applicationStatCard">
          <h3>Rejected</h3>
          <span>
            {applications.filter((app) => app.status === "Rejected").length}
          </span>
        </div>
      </div>

      <div className="applicationsTableContainer">
        <h3>Recent Applications</h3>

        <table className="applicationsTable">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Job Position</th>
              <th>Applied Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((app) => (
              <tr key={app.id}>
                <td>
                  <div className="applicantInfo">
                    <strong>{app.name}</strong>
                    <span>{app.email}</span>
                  </div>
                </td>

                <td>{app.job}</td>

                <td>{app.date}</td>

                <td>
                  <div className="statusDropdown">
                    <select
                      className={`applicationStatus ${app.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                      value={app.status}
                      onChange={(e) =>
                        handleStatusChange(app.id, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Accepted">Accepted</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>
                </td>
                <td>
                  <button
                    className="viewApplicationButton"
                    onClick={() =>
                      navigate(`/job-seekers/${app.candidateId}`, {
                        state: {
                          from: "/company-dashboard",
                          section: "Applications",
                        },
                      })
                    }
                  >
                    View Profile
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Applications;

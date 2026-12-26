
import { useState } from "react";

function ApplicationManagement() {
  const [applications, setApplications] = useState([
    {
      id: 1,
      candidate: "Sarah Ahmad",
      email: "sarah.ahmad@gmail.com",
      job: "Frontend Developer",
      company: "Tech Solutions",
      appliedDate: "Dec 24, 2026",
      status: "Under Review",
      location: "Beirut, Lebanon",
      coverLetter:
        "I am interested in this position because I enjoy building modern web applications using React and JavaScript. I would love to contribute to your development team.",
    },
    {
      id: 2,
      candidate: "Mohammad Ali",
      email: "mohammad.ali@gmail.com",
      job: "UI/UX Designer",
      company: "Creative Studio",
      appliedDate: "Dec 23, 2026",
      status: "Shortlisted",
      location: "Tyre, Lebanon",
      coverLetter:
        "I have a strong interest in user experience and interface design. I enjoy creating intuitive and accessible designs.",
    },
    {
      id: 3,
      candidate: "Lara Hassan",
      email: "lara.hassan@gmail.com",
      job: "Marketing Assistant",
      company: "Future Tech",
      appliedDate: "Dec 22, 2026",
      status: "Pending",
      location: "Saida, Lebanon",
      coverLetter:
        "I am excited to apply my communication and marketing skills in a professional environment.",
    },
    {
      id: 4,
      candidate: "Omar Khalil",
      email: "omar.khalil@gmail.com",
      job: "Software Engineer",
      company: "Digital Systems",
      appliedDate: "Dec 21, 2026",
      status: "Rejected",
      location: "Nabatieh, Lebanon",
      coverLetter:
        "I am passionate about software development and solving technical problems.",
    },
    {
      id: 5,
      candidate: "Maya Ibrahim",
      email: "maya.ibrahim@gmail.com",
      job: "Primary School Teacher",
      company: "Global Education",
      appliedDate: "Dec 20, 2026",
      status: "Pending",
      location: "Beirut, Lebanon",
      coverLetter:
        "I enjoy helping children learn and develop their abilities. I am looking forward to joining your educational team.",
    },
    {
      id: 6,
      candidate: "Karim Nasser",
      email: "karim.nasser@gmail.com",
      job: "Graphic Designer",
      company: "Creative Studio",
      appliedDate: "Dec 18, 2026",
      status: "Hired",
      location: "Jounieh, Lebanon",
      coverLetter:
        "I am a creative designer interested in branding, digital media, and visual communication.",
    },
  ]);

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [selectedApplication, setSelectedApplication] = useState(null);

  const updateStatus = (id, newStatus) => {
    setApplications((previous) =>
      previous.map((application) =>
        application.id === id
          ? { ...application, status: newStatus }
          : application
      )
    );

    if (selectedApplication?.id === id) {
      setSelectedApplication((previous) => ({
        ...previous,
        status: newStatus,
      }));
    }
  };

  const deleteApplication = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (confirmed) {
      setApplications((previous) =>
        previous.filter((application) => application.id !== id)
      );

      if (selectedApplication?.id === id) {
        setSelectedApplication(null);
      }
    }
  };

  const filteredApplications = applications.filter((application) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      application.candidate.toLowerCase().includes(searchValue) ||
      application.email.toLowerCase().includes(searchValue) ||
      application.job.toLowerCase().includes(searchValue) ||
      application.company.toLowerCase().includes(searchValue);

    const matchesStatus =
      filterStatus === "All" ||
      application.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const pendingCount = applications.filter(
    (application) => application.status === "Pending"
  ).length;

  const reviewCount = applications.filter(
    (application) => application.status === "Under Review"
  ).length;

  const shortlistedCount = applications.filter(
    (application) => application.status === "Shortlisted"
  ).length;

  const hiredCount = applications.filter(
    (application) => application.status === "Hired"
  ).length;

  return (
    <div className="adminApplicationManagement">

      {/* Statistics */}
      <div className="adminApplicationStats">
        <div className="adminApplicationStat">
          <span className="applicationStatIcon purple">▧</span>
          <div>
            <h3>{applications.length}</h3>
            <p>Total Applications</p>
          </div>
        </div>

        <div className="adminApplicationStat">
          <span className="applicationStatIcon yellow">◷</span>
          <div>
            <h3>{pendingCount + reviewCount}</h3>
            <p>Awaiting Review</p>
          </div>
        </div>

        <div className="adminApplicationStat">
          <span className="applicationStatIcon blue">★</span>
          <div>
            <h3>{shortlistedCount}</h3>
            <p>Shortlisted</p>
          </div>
        </div>

        <div className="adminApplicationStat">
          <span className="applicationStatIcon green">✓</span>
          <div>
            <h3>{hiredCount}</h3>
            <p>Successful Hires</p>
          </div>
        </div>
      </div>

      {/* Applications Table */}
      <div className="adminApplicationTableContainer">

        <div className="adminApplicationHeader">
          <div>
            <h2>All Applications</h2>
            <p>Monitor applications submitted across TalentBridge.</p>
          </div>

          <span className="adminApplicationCount">
            {filteredApplications.length} Applications
          </span>
        </div>

        {/* Search and Filter */}
        <div className="adminApplicationFilters">
          <div className="adminApplicationSearch">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search candidate, job, or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Under Review">Under Review</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Rejected">Rejected</option>
            <option value="Hired">Hired</option>
          </select>
        </div>

        {/* Table */}
        <div className="adminApplicationTableWrapper">
          <table className="adminApplicationTable">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Job Position</th>
                <th>Company</th>
                <th>Applied Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.map((application) => (
                <tr key={application.id}>
                  <td>
                    <div className="adminApplicationIdentity">
                      <div className="adminApplicationAvatar">
                        {application.candidate.charAt(0)}
                      </div>

                      <div>
                        <strong>{application.candidate}</strong>
                        <p>{application.email}</p>
                      </div>
                    </div>
                  </td>

                  <td>
                    <strong className="adminApplicationJob">
                      {application.job}
                    </strong>
                  </td>

                  <td>{application.company}</td>
                  <td>{application.appliedDate}</td>

                  <td>
                    <span
                      className={`applicationStatus ${application.status
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}
                    >
                      {application.status}
                    </span>
                  </td>

                  <td>
                    <div className="adminApplicationActions">
                      <button
                        className="viewApplication"
                        onClick={() =>
                          setSelectedApplication(application)
                        }
                      >
                        View
                      </button>

                      <button
                        className="deleteApplication"
                        onClick={() =>
                          deleteApplication(application.id)
                        }
                        title="Delete application"
                      >
                        ✕
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredApplications.length === 0 && (
            <div className="adminApplicationEmpty">
              <span>⌕</span>
              <h3>No applications found</h3>
              <p>Try changing your search or filter.</p>
            </div>
          )}
        </div>
      </div>

      {/* Application Details Modal */}
      {selectedApplication && (
        <div
          className="adminApplicationModalOverlay"
          onClick={() => setSelectedApplication(null)}
        >
          <div
            className="adminApplicationModal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="closeApplicationModal"
              onClick={() => setSelectedApplication(null)}
            >
              ✕
            </button>

            <span className="applicationModalLabel">
              APPLICATION DETAILS
            </span>

            <div className="applicationModalProfile">
              <div className="applicationModalAvatar">
                {selectedApplication.candidate.charAt(0)}
              </div>

              <div>
                <h2>{selectedApplication.candidate}</h2>
                <p>{selectedApplication.email}</p>
              </div>
            </div>

            <div className="applicationModalDetails">
              <div>
                <span>Job Position</span>
                <strong>{selectedApplication.job}</strong>
              </div>

              <div>
                <span>Company</span>
                <strong>{selectedApplication.company}</strong>
              </div>

              <div>
                <span>Location</span>
                <strong>{selectedApplication.location}</strong>
              </div>

              <div>
                <span>Applied Date</span>
                <strong>{selectedApplication.appliedDate}</strong>
              </div>

              <div>
                <span>Current Status</span>
                <strong>{selectedApplication.status}</strong>
              </div>
            </div>

            <div className="applicationCoverLetter">
              <h3>Cover Letter</h3>
              <p>{selectedApplication.coverLetter}</p>
            </div>

            <div className="applicationStatusActions">
              <label>Update Application Status</label>

              <select
                value={selectedApplication.status}
                onChange={(e) =>
                  updateStatus(
                    selectedApplication.id,
                    e.target.value
                  )
                }
              >
                <option value="Pending">Pending</option>
                <option value="Under Review">Under Review</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Rejected">Rejected</option>
                <option value="Hired">Hired</option>
              </select>
            </div>

            <button
              className="closeApplicationDetails"
              onClick={() => setSelectedApplication(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ApplicationManagement;

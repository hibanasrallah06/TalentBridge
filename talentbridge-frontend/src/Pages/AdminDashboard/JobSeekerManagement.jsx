
import { useState } from "react";

function JobSeekerManagement() {
  const [jobSeekers, setJobSeekers] = useState([
    {
      id: 1,
      name: "Sarah Ahmad",
      email: "sarah.ahmad@gmail.com",
      major: "Computer Science",
      location: "Beirut, Lebanon",
      status: "Active",
      joined: "Dec 20, 2026",
    },
    {
      id: 2,
      name: "Mohammad Ali",
      email: "mohammad.ali@gmail.com",
      major: "Graphic Design",
      location: "Tyre, Lebanon",
      status: "Active",
      joined: "Dec 18, 2026",
    },
    {
      id: 3,
      name: "Lara Hassan",
      email: "lara.hassan@gmail.com",
      major: "Business Administration",
      location: "Saida, Lebanon",
      status: "Pending",
      joined: "Dec 15, 2026",
    },
    {
      id: 4,
      name: "Omar Khalil",
      email: "omar.khalil@gmail.com",
      major: "Information Technology",
      location: "Nabatieh, Lebanon",
      status: "Suspended",
      joined: "Dec 10, 2026",
    },
    {
      id: 5,
      name: "Maya Ibrahim",
      email: "maya.ibrahim@gmail.com",
      major: "Education",
      location: "Beirut, Lebanon",
      status: "Active",
      joined: "Dec 08, 2026",
    },
    {
      id: 6,
      name: "Karim Nasser",
      email: "karim.nasser@gmail.com",
      major: "Mechanical Engineering",
      location: "Jounieh, Lebanon",
      status: "Pending",
      joined: "Dec 05, 2026",
    },
  ]);

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [selectedJobSeeker, setSelectedJobSeeker] = useState(null);

  const updateStatus = (id, newStatus) => {
    setJobSeekers((previous) =>
      previous.map((jobSeeker) =>
        jobSeeker.id === id
          ? { ...jobSeeker, status: newStatus }
          : jobSeeker
      )
    );

    if (selectedJobSeeker?.id === id) {
      setSelectedJobSeeker((previous) => ({
        ...previous,
        status: newStatus,
      }));
    }
  };

  const deleteJobSeeker = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job seeker?"
    );

    if (confirmed) {
      setJobSeekers((previous) =>
        previous.filter((jobSeeker) => jobSeeker.id !== id)
      );

      if (selectedJobSeeker?.id === id) {
        setSelectedJobSeeker(null);
      }
    }
  };

  const filteredJobSeekers = jobSeekers.filter((jobSeeker) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      jobSeeker.name.toLowerCase().includes(searchValue) ||
      jobSeeker.email.toLowerCase().includes(searchValue) ||
      jobSeeker.major.toLowerCase().includes(searchValue);

    const matchesStatus =
      filterStatus === "All" ||
      jobSeeker.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const activeCount = jobSeekers.filter(
    (jobSeeker) => jobSeeker.status === "Active"
  ).length;

  const pendingCount = jobSeekers.filter(
    (jobSeeker) => jobSeeker.status === "Pending"
  ).length;

  const suspendedCount = jobSeekers.filter(
    (jobSeeker) => jobSeeker.status === "Suspended"
  ).length;

  return (
    <div className="jobSeekerManagement">

      {/* Statistics */}
      <div className="adminJobSeekerStats">
        <div className="adminJobSeekerStat">
          <span className="jobSeekerStatIcon purple">♙</span>
          <div>
            <h3>{jobSeekers.length}</h3>
            <p>Total Job Seekers</p>
          </div>
        </div>

        <div className="adminJobSeekerStat">
          <span className="jobSeekerStatIcon green">✓</span>
          <div>
            <h3>{activeCount}</h3>
            <p>Active Accounts</p>
          </div>
        </div>

        <div className="adminJobSeekerStat">
          <span className="jobSeekerStatIcon yellow">◷</span>
          <div>
            <h3>{pendingCount}</h3>
            <p>Pending Accounts</p>
          </div>
        </div>

        <div className="adminJobSeekerStat">
          <span className="jobSeekerStatIcon red">!</span>
          <div>
            <h3>{suspendedCount}</h3>
            <p>Suspended Accounts</p>
          </div>
        </div>
      </div>

      {/* Job Seekers Table */}
      <div className="adminJobSeekerTableContainer">

        <div className="adminJobSeekerHeader">
          <div>
            <h2>Registered Job Seekers</h2>
            <p>View and manage job seeker accounts.</p>
          </div>

          <span className="jobSeekerCount">
            {filteredJobSeekers.length} Job Seekers
          </span>
        </div>

        {/* Search and Filter */}
        <div className="adminJobSeekerFilters">
          <div className="adminJobSeekerSearch">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search by name, email, or major..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>

        {/* Table */}
        <div className="adminJobSeekerTableWrapper">
          <table className="adminJobSeekerTable">
            <thead>
              <tr>
                <th>Job Seeker</th>
                <th>Major</th>
                <th>Location</th>
                <th>Joined</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredJobSeekers.map((jobSeeker) => (
                <tr key={jobSeeker.id}>
                  <td>
                    <div className="adminJobSeekerIdentity">
                      <div className="adminJobSeekerAvatar">
                        {jobSeeker.name.charAt(0)}
                      </div>

                      <div>
                        <strong>{jobSeeker.name}</strong>
                        <p>{jobSeeker.email}</p>
                      </div>
                    </div>
                  </td>

                  <td>{jobSeeker.major}</td>
                  <td>{jobSeeker.location}</td>
                  <td>{jobSeeker.joined}</td>

                  <td>
                    <span
                      className={`jobSeekerStatus ${jobSeeker.status.toLowerCase()}`}
                    >
                      {jobSeeker.status}
                    </span>
                  </td>

                  <td>
                    <div className="jobSeekerActions">
                      <button
                        className="viewJobSeeker"
                        onClick={() =>
                          setSelectedJobSeeker(jobSeeker)
                        }
                      >
                        View
                      </button>

                      {jobSeeker.status !== "Active" && (
                        <button
                          className="activateJobSeeker"
                          onClick={() =>
                            updateStatus(jobSeeker.id, "Active")
                          }
                        >
                          Activate
                        </button>
                      )}

                      {jobSeeker.status === "Active" && (
                        <button
                          className="suspendJobSeeker"
                          onClick={() =>
                            updateStatus(jobSeeker.id, "Suspended")
                          }
                        >
                          Suspend
                        </button>
                      )}

                      <button
                        className="deleteJobSeeker"
                        onClick={() =>
                          deleteJobSeeker(jobSeeker.id)
                        }
                        title="Delete job seeker"
                      >
                        ✕
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredJobSeekers.length === 0 && (
            <div className="adminJobSeekerEmpty">
              <span>⌕</span>
              <h3>No job seekers found</h3>
              <p>Try changing your search or filter.</p>
            </div>
          )}
        </div>
      </div>

      {/* Job Seeker Details Modal */}
      {selectedJobSeeker && (
        <div
          className="jobSeekerModalOverlay"
          onClick={() => setSelectedJobSeeker(null)}
        >
          <div
            className="jobSeekerDetailsModal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="closeJobSeekerModal"
              onClick={() => setSelectedJobSeeker(null)}
            >
              ✕
            </button>

            <div className="jobSeekerModalAvatar">
              {selectedJobSeeker.name.charAt(0)}
            </div>

            <h2>{selectedJobSeeker.name}</h2>
            <p className="jobSeekerModalEmail">
              {selectedJobSeeker.email}
            </p>

            <div className="jobSeekerModalDetails">
              <div>
                <span>Major</span>
                <strong>{selectedJobSeeker.major}</strong>
              </div>

              <div>
                <span>Location</span>
                <strong>{selectedJobSeeker.location}</strong>
              </div>

              <div>
                <span>Joined</span>
                <strong>{selectedJobSeeker.joined}</strong>
              </div>

              <div>
                <span>Account Status</span>
                <strong>{selectedJobSeeker.status}</strong>
              </div>
            </div>

            <button
              className="closeDetailsButton"
              onClick={() => setSelectedJobSeeker(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default JobSeekerManagement;

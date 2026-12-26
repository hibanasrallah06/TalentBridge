
import { useState } from "react";

function JobManagement() {
  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "Frontend Developer",
      company: "Tech Solutions",
      category: "Technology",
      location: "Beirut, Lebanon",
      type: "Full Time",
      salary: "$800 - $1,200",
      postedDate: "Dec 24, 2026",
      status: "Pending",
      description:
        "Looking for a frontend developer with knowledge of React, JavaScript, HTML, and CSS.",
    },
    {
      id: 2,
      title: "UI/UX Designer",
      company: "Creative Studio",
      category: "Design",
      location: "Remote",
      type: "Full Time",
      salary: "$700 - $1,000",
      postedDate: "Dec 23, 2026",
      status: "Published",
      description:
        "Seeking a creative designer to develop user-friendly interfaces and improve user experiences.",
    },
    {
      id: 3,
      title: "Software Engineer",
      company: "Digital Systems",
      category: "Technology",
      location: "Tyre, Lebanon",
      type: "Full Time",
      salary: "$1,000 - $1,500",
      postedDate: "Dec 22, 2026",
      status: "Published",
      description:
        "Join our development team to build and maintain software applications.",
    },
    {
      id: 4,
      title: "Marketing Assistant",
      company: "Future Tech",
      category: "Marketing",
      location: "Saida, Lebanon",
      type: "Part Time",
      salary: "$400 - $600",
      postedDate: "Dec 21, 2026",
      status: "Rejected",
      description:
        "Assist the marketing team with campaigns, social media, and content creation.",
    },
    {
      id: 5,
      title: "Primary School Teacher",
      company: "Global Education",
      category: "Education",
      location: "Nabatieh, Lebanon",
      type: "Full Time",
      salary: "$600 - $900",
      postedDate: "Dec 20, 2026",
      status: "Pending",
      description:
        "Looking for a qualified teacher to support students and prepare engaging lessons.",
    },
    {
      id: 6,
      title: "Graphic Designer",
      company: "Creative Studio",
      category: "Design",
      location: "Remote",
      type: "Freelance",
      salary: "$300 - $500",
      postedDate: "Dec 18, 2026",
      status: "Closed",
      description:
        "Create visual content, branding materials, and digital designs for clients.",
    },
  ]);

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [selectedJob, setSelectedJob] = useState(null);

  const updateStatus = (id, newStatus) => {
    setJobs((previousJobs) =>
      previousJobs.map((job) =>
        job.id === id ? { ...job, status: newStatus } : job
      )
    );

    if (selectedJob?.id === id) {
      setSelectedJob((previous) => ({
        ...previous,
        status: newStatus,
      }));
    }
  };

  const deleteJob = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this job posting?"
    );

    if (confirmed) {
      setJobs((previousJobs) =>
        previousJobs.filter((job) => job.id !== id)
      );

      if (selectedJob?.id === id) {
        setSelectedJob(null);
      }
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      job.title.toLowerCase().includes(searchValue) ||
      job.company.toLowerCase().includes(searchValue) ||
      job.category.toLowerCase().includes(searchValue);

    const matchesStatus =
      filterStatus === "All" || job.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const pendingCount = jobs.filter(
    (job) => job.status === "Pending"
  ).length;

  const publishedCount = jobs.filter(
    (job) => job.status === "Published"
  ).length;

  const rejectedCount = jobs.filter(
    (job) => job.status === "Rejected"
  ).length;

  const closedCount = jobs.filter(
    (job) => job.status === "Closed"
  ).length;

  return (
    <div className="adminJobManagement">

      {/* Statistics */}
      <div className="adminJobStats">
        <div className="adminJobStat">
          <span className="adminJobStatIcon purple">▤</span>
          <div>
            <h3>{jobs.length}</h3>
            <p>Total Job Posts</p>
          </div>
        </div>

        <div className="adminJobStat">
          <span className="adminJobStatIcon yellow">◷</span>
          <div>
            <h3>{pendingCount}</h3>
            <p>Pending Review</p>
          </div>
        </div>

        <div className="adminJobStat">
          <span className="adminJobStatIcon green">✓</span>
          <div>
            <h3>{publishedCount}</h3>
            <p>Published Jobs</p>
          </div>
        </div>

        <div className="adminJobStat">
          <span className="adminJobStatIcon red">!</span>
          <div>
            <h3>{rejectedCount + closedCount}</h3>
            <p>Rejected / Closed</p>
          </div>
        </div>
      </div>

      {/* Jobs Table */}
      <div className="adminJobTableContainer">

        <div className="adminJobHeader">
          <div>
            <h2>All Job Postings</h2>
            <p>Review and manage jobs published by companies.</p>
          </div>

          <span className="adminJobCount">
            {filteredJobs.length} Jobs
          </span>
        </div>

        {/* Search and Filter */}
        <div className="adminJobFilters">
          <div className="adminJobSearch">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search by job title, company, or category..."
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
            <option value="Published">Published</option>
            <option value="Rejected">Rejected</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        {/* Jobs Table */}
        <div className="adminJobTableWrapper">
          <table className="adminJobTable">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Company</th>
                <th>Category</th>
                <th>Location</th>
                <th>Posted Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredJobs.map((job) => (
                <tr key={job.id}>
                  <td>
                    <strong className="adminJobTitle">
                      {job.title}
                    </strong>
                    <p className="adminJobType">{job.type}</p>
                  </td>

                  <td>{job.company}</td>
                  <td>{job.category}</td>
                  <td>{job.location}</td>
                  <td>{job.postedDate}</td>

                  <td>
                    <span
                      className={`adminJobStatus ${job.status.toLowerCase()}`}
                    >
                      {job.status}
                    </span>
                  </td>

                  <td>
                    <div className="adminJobActions">
                      <button
                        className="viewAdminJob"
                        onClick={() => setSelectedJob(job)}
                      >
                        View
                      </button>

                      {job.status === "Pending" && (
                        <>
                          <button
                            className="approveAdminJob"
                            onClick={() =>
                              updateStatus(job.id, "Published")
                            }
                          >
                            Approve
                          </button>

                          <button
                            className="rejectAdminJob"
                            onClick={() =>
                              updateStatus(job.id, "Rejected")
                            }
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {job.status === "Published" && (
                        <button
                          className="closeAdminJob"
                          onClick={() =>
                            updateStatus(job.id, "Closed")
                          }
                        >
                          Close
                        </button>
                      )}

                      <button
                        className="deleteAdminJob"
                        onClick={() => deleteJob(job.id)}
                        title="Delete job"
                      >
                        ✕
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredJobs.length === 0 && (
            <div className="adminJobEmpty">
              <span>⌕</span>
              <h3>No jobs found</h3>
              <p>Try changing your search or filter.</p>
            </div>
          )}
        </div>
      </div>

      {/* Job Details Modal */}
      {selectedJob && (
        <div
          className="adminJobModalOverlay"
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="adminJobDetailsModal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="closeAdminJobModal"
              onClick={() => setSelectedJob(null)}
            >
              ✕
            </button>

            <span className="adminJobModalLabel">
              JOB POST DETAILS
            </span>

            <h2>{selectedJob.title}</h2>
            <p className="adminJobModalCompany">
              {selectedJob.company}
            </p>

            <div className="adminJobModalDetails">
              <div>
                <span>Category</span>
                <strong>{selectedJob.category}</strong>
              </div>

              <div>
                <span>Location</span>
                <strong>{selectedJob.location}</strong>
              </div>

              <div>
                <span>Employment Type</span>
                <strong>{selectedJob.type}</strong>
              </div>

              <div>
                <span>Salary</span>
                <strong>{selectedJob.salary}</strong>
              </div>

              <div>
                <span>Posted Date</span>
                <strong>{selectedJob.postedDate}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{selectedJob.status}</strong>
              </div>
            </div>

            <div className="adminJobDescription">
              <h3>Job Description</h3>
              <p>{selectedJob.description}</p>
            </div>

            <button
              className="closeAdminJobDetails"
              onClick={() => setSelectedJob(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default JobManagement;

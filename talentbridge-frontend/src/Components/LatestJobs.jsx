import { useNavigate } from "react-router-dom";
function LatestJobs() {
  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Tech Solutions",
      location: "Beirut, Lebanon",
      type: "Full Time",
      category: "Technology",
    },
    {
      id: 2,
      title: "Graphic Designer",
      company: "Creative Studio",
      location: "Tyre, Lebanon",
      type: "Part Time",
      category: "Design",
    },
    {
      id: 3,
      title: "Marketing Specialist",
      company: "Growth Agency",
      location: "Remote",
      type: "Full Time",
      category: "Marketing",
    },
  ];

  const navigate = useNavigate();

  return (
    <section className="latestJobsSection">
      <p className="latestJobsLabel">CAREER OPPORTUNITIES</p>

      <h2>Latest Job Opportunities</h2>

      <p className="latestJobsDescription">
        Discover opportunities that match your skills, passion and ambitions.
      </p>

      <div className="jobsContainer">
        {jobs.map((job) => (
          <div className="jobCard" key={job.id}>
            <div className="jobCardTop">
              <span className="jobCategory">{job.category}</span>
              <span className="jobType">{job.type}</span>
            </div>

            <h3>{job.title}</h3>

            <p className="jobCompany">{job.company}</p>

            <p className="jobLocation">{job.location}</p>

            <button
              className="applyButton"
              onClick={() => navigate(`/jobs/${job.id}`)}
            >
              View Details
            </button>
          </div>
        ))}
      </div>

      <button className="viewAllJobsButton" onClick={() => navigate("/jobs")}>
        Explore All Jobs →
      </button>
    </section>
  );
}

export default LatestJobs;

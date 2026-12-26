
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function JobSeekerSavedJobs() {
  const navigate = useNavigate();

  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("savedJobs")) || [];
    } catch {
      return [];
    }
  });

  const handleRemoveJob = (id) => {
    const updatedJobs = savedJobs.filter((job) => job.id !== id);

    setSavedJobs(updatedJobs);
    localStorage.setItem("savedJobs", JSON.stringify(updatedJobs));
  };

  return (
    <div className="savedJobsPage">
      <div className="savedJobsHeader">
        <button
          className="browseJobsBtn"
          onClick={() => navigate("/jobs")}
        >
          Browse Jobs
        </button>
      </div>

      {savedJobs.length === 0 ? (
        <div className="emptySavedJobs">
          <div className="emptySavedJobsIcon">☆</div>
          <h3>No Saved Jobs Yet</h3>
          <p>
            Save interesting opportunities while browsing jobs
            and they will appear here.
          </p>

          <button
            className="browseJobsBtn"
            onClick={() => navigate("/jobs")}
          >
            Explore Jobs
          </button>
        </div>
      ) : (
        <div className="savedJobsGrid">
          {savedJobs.map((job) => (
            <div className="savedJobCard" key={job.id}>
              <div className="savedJobCardHeader">
                <div className="savedJobCompanyIcon">
                  {job.company?.charAt(0) || "C"}
                </div>

                <button
                  className="removeSavedJobIcon"
                  onClick={() => handleRemoveJob(job.id)}
                  title="Remove saved job"
                >
                  ♥
                </button>
              </div>

              <h3>{job.title}</h3>
              <p className="savedJobCompany">{job.company}</p>

              <div className="savedJobDetails">
                <span>📍 {job.location}</span>
                <span>💼 {job.type}</span>
                <span>★ {job.level}</span>
              </div>

              <div className="savedJobCardFooter">
                <button
                  className="viewSavedJobBtn"
                  onClick={() => navigate(`/jobs/${job.id}`)}
                >
                  View Details
                </button>

                <button
                  className="removeSavedJobBtn"
                  onClick={() => handleRemoveJob(job.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default JobSeekerSavedJobs;

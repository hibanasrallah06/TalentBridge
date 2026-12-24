import { useState, useRef, useEffect } from "react";

function ManageJobs() {
  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "Frontend Developer",
      category: "Technology",
      location: "Beirut",
      type: "Full Time",
      experience: "Entry Level",
      salary: "$1,200 - $1,800",
      description:
        "We are looking for a creative Frontend Developer to join our team.",
      responsibilities: [
        "Build responsive user interfaces",
        "Work with the development team",
        "Improve website performance",
      ],
      requirements: [
        "Knowledge of React",
        "Understanding of HTML and CSS",
        "Problem-solving skills",
      ],
      skills: ["React", "JavaScript", "CSS"],
      benefits: ["Flexible working hours", "Professional development"],
      deadline: "2027-01-31",
      applications: 12,
      status: "Active",
      postedDate: "2026-12-19",
    },
    {
      id: 2,
      title: "Graphic Designer",
      category: "Design",
      location: "Tyre",
      type: "Part Time",
      experience: "Entry Level",
      salary: "$500 - $800",
      description: "We are looking for a talented Graphic Designer.",
      responsibilities: ["Create visual designs", "Develop brand materials"],
      requirements: ["Knowledge of Photoshop", "Creative thinking"],
      skills: ["Photoshop", "Illustrator", "Branding"],
      benefits: ["Flexible schedule"],
      deadline: "2027-01-25",
      applications: 8,
      status: "Active",
      postedDate: "2026-12-15",
    },
    {
      id: 3,
      title: "Marketing Specialist",
      category: "Marketing",
      location: "Remote",
      type: "Full Time",
      experience: "Mid Level",
      salary: "$1,000 - $1,500",
      description:
        "We are looking for a Marketing Specialist to support our campaigns.",
      responsibilities: [
        "Manage marketing campaigns",
        "Analyze campaign results",
      ],
      requirements: ["Marketing experience", "Communication skills"],
      skills: ["Marketing", "SEO", "Communication"],
      benefits: ["Remote work"],
      deadline: "2027-01-20",
      applications: 5,
      status: "Closed",
      postedDate: "2026-12-10",
    },
  ]);

  const [showJobForm, setShowJobForm] = useState(false);

  const [formMessage, setFormMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const initialJob = {
    title: "",
    category: "",
    location: "",
    type: "",
    experience: "",
    salary: "",
    description: "",
    responsibilities: "",
    requirements: "",
    skills: "",
    benefits: "",
    deadline: "",
  };

  const [newJob, setNewJob] = useState(initialJob);

  // Get today's local date
  const getLocalToday = () => {
    const today = new Date();

    return [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");
  };

  // Display validation messages
  const showMessage = (type, message) => {
    setMessageType(type);
    setFormMessage(message);
  };

  // Publish a new job
  const handlePublishJob = (e) => {
    e.preventDefault();

    setFormMessage("");

    const title = newJob.title.trim();
    const location = newJob.location.trim();
    const description = newJob.description.trim();
    const salary = newJob.salary.trim();

    // Convert responsibilities into an array
    const responsibilities = newJob.responsibilities
      .split("\n")
      .map((item) => item.trim())
      .filter((item) => item !== "");

    // Convert requirements into an array
    const requirements = newJob.requirements
      .split("\n")
      .map((item) => item.trim())
      .filter((item) => item !== "");

    // Convert skills into an array
    const skills = newJob.skills
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item !== "");

    // Convert benefits into an array
    const benefits = newJob.benefits
      .split("\n")
      .map((item) => item.trim())
      .filter((item) => item !== "");

    // Check required fields
    if (
      !title ||
      !newJob.category ||
      !location ||
      !newJob.type ||
      !newJob.experience ||
      !description ||
      !newJob.deadline
    ) {
      showMessage("error", "Please complete all required fields.");
      return;
    }

    // Check title length
    if (title.length < 3) {
      showMessage("error", "Job title must contain at least 3 characters.");
      return;
    }

    // Check description length
    if (description.length < 30) {
      showMessage(
        "error",
        "Job description must contain at least 30 characters.",
      );
      return;
    }

    // Check responsibilities
    if (responsibilities.length === 0) {
      showMessage("error", "Please enter at least one responsibility.");
      return;
    }

    // Check requirements
    if (requirements.length === 0) {
      showMessage("error", "Please enter at least one requirement.");
      return;
    }

    // Check skills
    if (skills.length === 0) {
      showMessage("error", "Please enter at least one required skill.");
      return;
    }

    // Check salary if provided
    if (salary && !/\d/.test(salary)) {
      showMessage(
        "error",
        "Please enter a valid salary range containing a number.",
      );
      return;
    }

    // Check deadline
    const localToday = getLocalToday();

    if (newJob.deadline < localToday) {
      showMessage("error", "Application deadline cannot be in the past.");
      return;
    }

    // Create the new job
    const jobToAdd = {
      ...newJob,
      title,
      location,
      description,
      salary,
      responsibilities,
      requirements,
      skills,
      benefits,
      id: Date.now(),
      applications: 0,
      status: "Active",
      postedDate: localToday,
    };

    // Add the job
    setJobs((prevJobs) => [...prevJobs, jobToAdd]);

    // Reset the form fields
    setNewJob({ ...initialJob });

    // Show success message without closing the form
    showMessage("success", "Your job has been published successfully!");
  };

  const formMessageRef = useRef(null);
  useEffect(() => {
    if (formMessage) {
      setTimeout(() => {
        if (formMessageRef.current) {
          const elementPosition =
            formMessageRef.current.getBoundingClientRect().top + window.scrollY;

          window.scrollTo({
            top: elementPosition - 130,
            behavior: "smooth",
          });
        }
      }, 100);
    }
  }, [formMessage]);

  return (
    <div className="manageJobsPage">
      <div className="manageJobsHeader">
        <button
          type="button"
          className="addJobButton"
          onClick={() => {
            setShowJobForm(!showJobForm);
            setFormMessage("");
          }}
        >
          + Post New Job
        </button>
      </div>

      {showJobForm && (
        <form className="newJobForm" onSubmit={handlePublishJob} noValidate>
          <div className="jobFormHeading">
            <h3>Post a New Job</h3>
            <p>Provide the details of the opportunity you want to publish.</p>
          </div>

          {/* VALIDATION MESSAGE */}
          {formMessage && (
            <div ref={formMessageRef} className={`formMessage ${messageType}`}>
              <span>{messageType === "error" ? "!" : "✓"}</span>
              <p>{formMessage}</p>
            </div>
          )}

          {/* BASIC INFORMATION */}
          <div className="jobFormSection">
            <h4>1. Basic Information</h4>

            <div className="jobFormGrid">
              <div>
                <label>Job Title *</label>
                <input
                  type="text"
                  maxLength={100}
                  minLength={3}
                  placeholder="e.g. Frontend Developer"
                  value={newJob.title}
                  onChange={(e) =>
                    setNewJob({
                      ...newJob,
                      title: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div>
                <label>Category *</label>
                <select
                  value={newJob.category}
                  onChange={(e) =>
                    setNewJob({
                      ...newJob,
                      category: e.target.value,
                    })
                  }
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Technology">Technology</option>
                  <option value="Design">Design</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Business">Business</option>
                  <option value="Education">Education</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Healthcare">Healthcare</option>
                </select>
              </div>

              <div>
                <label>Location *</label>
                <input
                  type="text"
                  maxLength={100}
                  placeholder="e.g. Beirut, Tyre, Remote"
                  value={newJob.location}
                  onChange={(e) =>
                    setNewJob({
                      ...newJob,
                      location: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div>
                <label>Employment Type *</label>
                <select
                  value={newJob.type}
                  onChange={(e) =>
                    setNewJob({
                      ...newJob,
                      type: e.target.value,
                    })
                  }
                  required
                >
                  <option value="">Select Employment Type</option>
                  <option value="Full Time">Full Time</option>
                  <option value="Part Time">Part Time</option>
                  <option value="Internship">Internship</option>
                  <option value="Contract">Contract</option>
                  <option value="Remote">Remote</option>
                </select>
              </div>

              <div>
                <label>Experience Level *</label>
                <select
                  value={newJob.experience}
                  onChange={(e) =>
                    setNewJob({
                      ...newJob,
                      experience: e.target.value,
                    })
                  }
                  required
                >
                  <option value="">Select Experience Level</option>
                  <option value="Entry Level">Entry Level</option>
                  <option value="Mid Level">Mid Level</option>
                  <option value="Experienced">Experienced</option>
                </select>
              </div>

              <div>
                <label>Salary Range</label>
                <input
                  type="text"
                  placeholder="e.g. $1,000 - $1,500"
                  value={newJob.salary}
                  onChange={(e) =>
                    setNewJob({
                      ...newJob,
                      salary: e.target.value,
                    })
                  }
                />
              </div>
            </div>
          </div>

          {/* JOB DESCRIPTION */}
          <div className="jobFormSection">
            <h4>2. Job Description</h4>

            <label>About This Position *</label>
            <textarea
              rows="4"
              minLength={30}
              maxLength={3000}
              placeholder="Describe the job opportunity..."
              value={newJob.description}
              onChange={(e) =>
                setNewJob({
                  ...newJob,
                  description: e.target.value,
                })
              }
              required
            />

            <label>Responsibilities *</label>
            <textarea
              rows="4"
              maxLength={2000}
              placeholder={
                "Enter each responsibility on a new line:\nDevelop user interfaces\nCollaborate with the team"
              }
              value={newJob.responsibilities}
              onChange={(e) =>
                setNewJob({
                  ...newJob,
                  responsibilities: e.target.value,
                })
              }
              required
            />

            <label>Requirements *</label>
            <textarea
              rows="4"
              maxLength={2000}
              placeholder={
                "Enter each requirement on a new line:\nBachelor's degree or equivalent\nGood communication skills"
              }
              value={newJob.requirements}
              onChange={(e) =>
                setNewJob({
                  ...newJob,
                  requirements: e.target.value,
                })
              }
              required
            />

            <label>Required Skills *</label>
            <input
              type="text"
              maxLength={500}
              placeholder="React, JavaScript, HTML, CSS (separate with commas)"
              value={newJob.skills}
              onChange={(e) =>
                setNewJob({
                  ...newJob,
                  skills: e.target.value,
                })
              }
              required
            />
          </div>

          {/* BENEFITS AND DEADLINE */}
          <div className="jobFormSection">
            <h4>3. Benefits & Application</h4>

            <label>Benefits</label>
            <textarea
              rows="3"
              maxLength={1500}
              placeholder={
                "Enter each benefit on a new line:\nFlexible working hours\nProfessional development"
              }
              value={newJob.benefits}
              onChange={(e) =>
                setNewJob({
                  ...newJob,
                  benefits: e.target.value,
                })
              }
            />

            <label>Application Deadline *</label>
            <input
              type="date"
              value={newJob.deadline}
              min={getLocalToday()}
              onChange={(e) =>
                setNewJob({
                  ...newJob,
                  deadline: e.target.value,
                })
              }
              required
            />
          </div>

          {/* FORM BUTTONS */}
          <div className="jobFormActions">
            <button
              type="button"
              onClick={() => {
                setShowJobForm(false);
                setNewJob({ ...initialJob });
                setFormMessage("");
              }}
            >
              Cancel
            </button>

            <button type="submit">Publish Job</button>
          </div>
        </form>
      )}

      {/* JOB STATISTICS */}
      <div className="jobsSummary">
        <div>
          <h3>{jobs.length}</h3>
          <p>Total Job Posts</p>
        </div>

        <div>
          <h3>{jobs.filter((job) => job.status === "Active").length}</h3>
          <p>Active Jobs</p>
        </div>

        <div>
          <h3>{jobs.reduce((total, job) => total + job.applications, 0)}</h3>
          <p>Total Applications</p>
        </div>
      </div>

      {/* JOB LIST */}
      <div className="jobsTableContainer">
        <h3>Your Job Posts</h3>

        <div className="jobsList">
          {jobs.map((job) => (
            <div className="managedJobCard" key={job.id}>
              <div className="managedJobInfo">
                <h4>{job.title}</h4>
                <p>
                  {job.category} · {job.location} · {job.type}
                </p>
              </div>

              <div className="managedJobApplications">
                <strong>{job.applications}</strong>
                <span>Applications</span>
              </div>

              <span className={`jobStatus ${job.status.toLowerCase()}`}>
                {job.status}
              </span>

              <button
                type="button"
                className="deleteJobButton"
                onClick={() => {
                  const confirmDelete = window.confirm(
                    `Are you sure you want to delete "${job.title}"?`,
                  );

                  if (confirmDelete) {
                    setJobs((prevJobs) =>
                      prevJobs.filter((item) => item.id !== job.id),
                    );
                  }
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ManageJobs;

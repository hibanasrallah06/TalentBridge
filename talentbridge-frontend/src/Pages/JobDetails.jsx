import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

function JobDetails() {
  const [showMeetingForm, setShowMeetingForm] = useState(false);
  const [meetingSuccess, setMeetingSuccess] = useState(false);

  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [applicationSuccess, setApplicationSuccess] = useState(false);

  const applicationSuccessRef = useRef(null);
  const meetingSuccessRef = useRef(null);

  useEffect(() => {
    if (meetingSuccess && meetingSuccessRef.current) {
      meetingSuccessRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [meetingSuccess]);

  useEffect(() => {
    if (applicationSuccess && applicationSuccessRef.current) {
      applicationSuccessRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [applicationSuccess]);

  const { id } = useParams();
  const navigate = useNavigate();

  // Temporary sample jobs
  // Later, this data will come from the .NET backend.
  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Tech Solutions",
      category: "Technology",
      location: "Beirut",
      type: "Full Time",
      level: "Entry Level",
      salary: "$1,200 - $1,800",
      description:
        "We are looking for a creative Frontend Developer to build modern and responsive websites and deliver excellent user experiences.",

      requirements: [
        "Knowledge of HTML, CSS, and JavaScript",
        "Experience with React is an advantage",
        "Understanding of responsive web design",
        "Problem-solving and teamwork skills",
      ],

      benefits: [
        "Competitive salary",
        "Professional development opportunities",
        "Friendly working environment",
        "Career growth opportunities",
      ],

      aboutCompany:
        "Tech Solutions is a technology company focused on developing modern digital solutions and helping businesses improve their online presence.",
    },
    {
      id: 2,
      title: "Graphic Designer",
      company: "Creative Studio",
      category: "Design",
      location: "Tyre",
      type: "Part Time",
      level: "Entry Level",
      salary: "$500 - $800",
      description:
        "Join our creative team and help design attractive visuals and digital experiences.",
      requirements: [
        "Knowledge of Adobe Photoshop and Illustrator",
        "Creative thinking and attention to detail",
        "Understanding of typography and color theory",
        "Ability to create social media designs",
      ],

      benefits: [
        "Flexible working hours",
        "Creative working environment",
        "Opportunity to work on different projects",
        "Professional growth",
      ],

      aboutCompany:
        "Creative Studio is a design agency specializing in branding, graphic design, and creative digital content.",
    },
    {
      id: 3,
      title: "Marketing Specialist",
      company: "Growth Agency",
      category: "Marketing",
      location: "Remote",
      type: "Full Time",
      level: "Mid Level",
      salary: "$1,000 - $1,500",
      description:
        "We are searching for a marketing specialist to develop campaigns and grow our online presence.",
      requirements: [
        "Knowledge of digital marketing strategies",
        "Understanding of social media platforms",
        "Good communication and writing skills",
        "Analytical and creative thinking",
      ],

      benefits: [
        "Competitive salary",
        "Remote working opportunities",
        "Professional training",
        "Career advancement",
      ],

      aboutCompany:
        "Growth Agency helps businesses grow through digital marketing, social media management, and strategic campaigns.",
    },
    {
      id: 4,
      title: "Software Engineer",
      company: "Innovate Tech",
      category: "Technology",
      location: "Beirut",
      type: "Full Time",
      level: "Mid Level",
      salary: "$1,500 - $2,000",
      description:
        "Work with our development team to create and maintain software applications.",
      requirements: [
        "Knowledge of programming languages",
        "Understanding of software development principles",
        "Problem-solving skills",
        "Ability to work in a development team",
      ],

      benefits: [
        "Competitive salary",
        "Health and wellness benefits",
        "Technical training",
        "Career development opportunities",
      ],

      aboutCompany:
        "Innovate Tech is a software development company building innovative applications and technology solutions for businesses.",
    },
  ];

  // Find the selected job
  const job = jobs.find((item) => item.id === Number(id));

  // Handle invalid job ID
  if (!job) {
    return (
      <div className="jobNotFound">
        <h2>Job Not Found</h2>
        <p>The job you're looking for doesn't exist.</p>
        <button onClick={() => navigate("/jobs")}>Back to Jobs</button>
      </div>
    );
  }

  return (
    <div className="jobDetailsPage">
      <div className="jobDetailsHeader">
        <button className="backToJobsButton" onClick={() => navigate("/jobs")}>
          ← Back to Jobs
        </button>
        <br />

        <span className="jobDetailsCategory">{job.category}</span>

        <h1>{job.title}</h1>

        <h3>{job.company}</h3>

        <div className="jobDetailsInfo">
          <span> {job.location}</span>
          <span> {job.type}</span>
          <span> {job.level}</span>
          <span> {job.salary}</span>
        </div>
      </div>

      <div className="jobDetailsContent">
        <div className="jobDescriptionSection">
          <h2>Job Description</h2>
          <p>{job.description}</p>
        </div>

        {/* Job Requirements */}
        <div className="jobInfoSection">
          <h2>Job Requirements</h2>

          <ul>
            {job.requirements.map((requirement, index) => (
              <li key={index}>{requirement}</li>
            ))}
          </ul>
        </div>

        {/* What We Offer */}
        <div className="jobInfoSection">
          <h2>What We Offer</h2>

          <ul>
            {job.benefits.map((benefit, index) => (
              <li key={index}>{benefit}</li>
            ))}
          </ul>
        </div>

        {/* About the Company */}
        <div className="jobInfoSection">
          <h2>About the Company</h2>

          <p>{job.aboutCompany}</p>
        </div>

        <div className="jobDetailsActions">
          <button
            className="applyJobButton"
            onClick={() => {
              setShowApplicationForm((prev) => !prev);
              setShowMeetingForm(false);
              setApplicationSuccess(false);
              setMeetingSuccess(false);
            }}
          >
            Apply Now
          </button>

          <button
            className="requestMeetingButton"
            onClick={() => {
              setShowMeetingForm((prev) => !prev);
              setShowApplicationForm(false);
              setMeetingSuccess(false);
              setApplicationSuccess(false);
            }}
          >
            Request a Meeting with HR
          </button>
        </div>

        {/* Application Form */}
        {showApplicationForm && (
          <div className="applicationFormSection">
            <h2>Apply for {job.title}</h2>

            <p>
              Submit your application to {job.company}. Make sure your
              information is correct.
            </p>

            {applicationSuccess ? (
              <div className="applicationSuccess" ref={applicationSuccessRef}>
                Your application has been submitted successfully!
              </div>
            ) : (
              <form
                className="applicationForm"
                onSubmit={(e) => {
                  e.preventDefault();
                  setApplicationSuccess(true);
                }}
              >
                <label>Full Name</label>
                <input
                  type="text"
                  name="applicantName"
                  placeholder="Enter your full name"
                  required
                />

                <label>Email Address</label>
                <input
                  type="email"
                  name="applicantEmail"
                  placeholder="Enter your email"
                  required
                />

                <label>Upload Your CV (PDF)</label>
                <input
                  type="file"
                  name="cv"
                  accept=".pdf,application/pdf"
                  required
                />

                <label>LinkedIn Profile (Optional)</label>
                <input
                  type="url"
                  name="linkedin"
                  placeholder="https://linkedin.com/in/your-profile"
                />

                <label>Portfolio Website (Optional)</label>
                <input
                  type="url"
                  name="portfolio"
                  placeholder="https://yourportfolio.com"
                />

                <label>Cover Letter</label>
                <textarea
                  name="coverLetter"
                  rows="6"
                  placeholder="Tell the company why you are a good fit for this position..."
                  required
                />

                <button type="submit" className="submitApplicationButton">
                  Submit Application
                </button>
              </form>
            )}
          </div>
        )}

        {showMeetingForm && (
          <div className="meetingRequestSection">
            <h2>Request a Meeting</h2>

            <p>
              Introduce yourself and choose a suitable time to meet with the HR
              team at {job.company}.
            </p>

            {meetingSuccess ? (
              <div className="meetingSuccess" ref={meetingSuccessRef}>
                Your meeting request has been submitted successfully!
              </div>
            ) : (
              <form
                className="meetingRequestForm"
                onSubmit={(e) => {
                  e.preventDefault();
                  setMeetingSuccess(true);
                }}
              >
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  required
                />

                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />

                <label>Preferred Meeting Date</label>
                <input
                  type="date"
                  name="meetingDate"
                  min={new Date().toISOString().split("T")[0]}
                  required
                />

                <label>Preferred Meeting Time</label>
                <input type="time" name="meetingTime" required />

                <label>Message to HR</label>
                <textarea
                  name="message"
                  placeholder="Introduce yourself and explain why you would like to meet..."
                  rows="5"
                  required
                />

                <button type="submit" className="submitMeetingButton">
                  Send Meeting Request
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default JobDetails;

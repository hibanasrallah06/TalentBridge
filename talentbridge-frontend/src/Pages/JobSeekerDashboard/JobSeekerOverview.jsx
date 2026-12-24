function JobSeekerOverview({ onNavigate }) {
  const stats = [
    {
      title: "Applications Sent",
      value: "12",
      icon: "📨",
      description: "Jobs you've applied for",
    },
    {
      title: "Under Review",
      value: "5",
      icon: "⏳",
      description: "Applications being reviewed",
    },
    {
      title: "Interviews",
      value: "3",
      icon: "📅",
      description: "Interview opportunities",
    },
    {
      title: "Saved Jobs",
      value: "8",
      icon: "☆",
      description: "Opportunities saved",
    },
  ];

  return (
    <div className="jobSeekerOverview">
      <div className="jobSeekerStats">
        {stats.map((stat) => (
          <div className="jobSeekerStatCard" key={stat.title}>
            <div className="jobSeekerStatTop">
              <span>{stat.title}</span>
              <span className="jobSeekerStatIcon">{stat.icon}</span>
            </div>

            <h2>{stat.value}</h2>
            <p>{stat.description}</p>
          </div>
        ))}
      </div>

      <div className="profileCompletionCard">
        <div className="profileCompletionInfo">
          <div>
            <h3>Complete Your Profile</h3>
            <p>
              A complete profile helps companies understand your skills and
              experience.
            </p>
          </div>

          <span>75%</span>
        </div>

        <div className="profileProgress">
          <div className="profileProgressFill"></div>
        </div>

        <button
          className="completeProfileBtn"
          onClick={() => onNavigate("My Profile")}
        >
          Complete Profile →
        </button>
      </div>

      <div className="recentApplications">
        <div className="sectionHeader">
          <div>
            <h3>Recent Applications</h3>
            <p>Keep track of your latest job applications.</p>
          </div>

          <button
            className="viewAllBtn"
            onClick={() => onNavigate("My Applications")}
          >
            View All →
          </button>
        </div>

        <div className="applicationsTable">
          <div className="applicationRow applicationTableHeader">
            <span>Job Position</span>
            <span>Company</span>
            <span>Date Applied</span>
            <span>Status</span>
          </div>

          <div className="applicationRow">
            <span className="applicationJob">Frontend Developer</span>
            <span>Tech Solutions</span>
            <span>Dec 20, 2026</span>
            <span className="applicationStatus underReview">Under Review</span>
          </div>

          <div className="applicationRow">
            <span className="applicationJob">UI/UX Designer</span>
            <span>Creative Studio</span>
            <span>Dec 18, 2026</span>
            <span className="applicationStatus shortlisted">Shortlisted</span>
          </div>

          <div className="applicationRow">
            <span className="applicationJob">Software Engineer</span>
            <span>Digital Systems</span>
            <span>Dec 15, 2026</span>
            <span className="applicationStatus rejected">Rejected</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobSeekerOverview;

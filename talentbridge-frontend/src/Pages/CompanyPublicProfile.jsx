
function CompanyPublicProfile() {
  return (
    <div className="publicCompanyPage">

      {/* Company Header */}
      <section className="publicCompanyHeader">
        <div className="publicCompanyLogo">
          TB
        </div>

        <div className="publicCompanyInfo">
          <h1>TalentBridge Company</h1>
          <p>Technology • Beirut, Lebanon</p>
        </div>

        <a href="/jobs" className="companyJobsBtn">
          View Open Positions
        </a>
      </section>

      {/* Company Details */}
      <section className="publicCompanyContent">

        <div className="publicCompanyAbout">
          <h2>About the Company</h2>
          <p>
            We are a company looking for talented professionals to join our
            team. We believe in innovation, collaboration, and creating
            opportunities for people to grow their careers.
          </p>
        </div>

        <div className="publicCompanyDetails">
          <h2>Company Information</h2>

          <div>
            <span>Industry</span>
            <p>Technology</p>
          </div>

          <div>
            <span>Company Size</span>
            <p>11-50 Employees</p>
          </div>

          <div>
            <span>Location</span>
            <p>Beirut, Lebanon</p>
          </div>

          <div>
            <span>Website</span>
            <a href="https://www.example.com" target="_blank" rel="noreferrer">
              Visit Website
            </a>
          </div>

          <div>
            <span>LinkedIn</span>
            <p>Not provided</p>
          </div>
        </div>

      </section>

      {/* Job Opportunities */}
      <section className="publicCompanyJobs">
        <h2>Open Positions</h2>
        <p>Explore the latest opportunities at TalentBridge Company.</p>

        {/* We'll add the job cards here */}
      </section>

    </div>
  );
}

export default CompanyPublicProfile;
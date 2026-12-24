import { useNavigate } from "react-router-dom";

function ForCompanies() {
  const benefits = [
    {
      id: 1,
      title: "Discover Qualified Candidates",
      description:
        "Find graduates with the skills and qualifications your company needs.",
    },
    {
      id: 2,
      title: "Explore Real Projects",
      description:
        "Evaluate candidates through their portfolios and practical work.",
    },
    {
      id: 3,
      title: "Connect Directly",
      description:
        "Send meeting invitations and connect with promising candidates.",
    },
  ];
  const navigate = useNavigate();

  return (
    <section className="forCompaniesSection">
      <div className="companiesContent">
        <p className="companiesLabel">FOR EMPLOYERS & RECRUITERS</p>

        <h2>Find the Talent That Moves Your Business Forward.</h2>

        <p className="companiesDescription">
          Discover promising graduates, explore their real projects and connect
          with professionals who can help your company grow.
        </p>

        <div className="companiesBenefits">
          {benefits.map((benefit) => (
            <div className="companyBenefit" key={benefit.id}>
              <span>✓</span>

              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>

        <button className="startHiringButton" onClick={() => navigate(`/job-seekers`)}>
          Start Hiring
        </button>
        
      </div>

      <div className="companiesImage">
        <img
          src="Public/images/companies.avif"
          alt="Recruitment team discovering talented candidates"
        />
      </div>
    </section>
  );
}

export default ForCompanies;

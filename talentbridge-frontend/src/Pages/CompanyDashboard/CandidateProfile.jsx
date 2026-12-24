import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

function CandidateProfile() {
  const navigate = useNavigate();

  const location = useLocation();

  const goBack = () => {
    if (location.state?.from === "/company-dashboard") {
      navigate("/company-dashboard", {
        state: {
          section: location.state.section || "Applications",
        },
      });
    } else {
      navigate("/job-seekers");
    }
  };

  const [showContactForm, setShowContactForm] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  const contactSuccessRef = useRef(null);

  useEffect(() => {
    if (contactSuccess) {
      setTimeout(() => {
        if (contactSuccessRef.current) {
          const elementPosition =
            contactSuccessRef.current.getBoundingClientRect().top +
            window.scrollY;

          window.scrollTo({
            top: elementPosition - 250,
            behavior: "smooth",
          });
        }
      }, 150);
    }
  }, [contactSuccess]);

  const candidates = [
    {
      id: 1,
      candidateId: 1,
      name: "Sophia Williams",
      major: "Graphic Design",
      field: "Design",
      location: "Beirut",
      experience: "Entry Level",
      skills: ["Photoshop", "Illustrator", "Branding"],
      availability: "Available",
      cv: "",
      linkedin: "",
      github: "",
    },
    {
      id: 2,
      candidateId: 2,
      name: "Daniel Smith",
      major: "Computer Science",
      field: "Technology",
      location: "Tyre",
      experience: "Mid Level",
      skills: ["React", "C#", "SQL"],
      availability: "Available",
      cv: "",
      linkedin: "",
      github: "",
    },
    {
      id: 3,
      candidateId: 3,
      name: "Emma Johnson",
      major: "Business Administration",
      field: "Business",
      location: "Sidon",
      experience: "Entry Level",
      skills: ["Management", "Communication", "Marketing"],
      availability: "Available",
      cv: "",
      linkedin: "",
      github: "",
    },
    {
      id: 4,
      candidateId: 4,
      name: "Michael Brown",
      major: "Mechanical Engineering",
      field: "Engineering",
      location: "Beirut",
      experience: "Experienced",
      skills: ["AutoCAD", "Design", "Problem Solving"],
      availability: "Available",
      cv: "",
      linkedin: "",
      github: "",
    },
    {
      id: 5,
      candidateId: 5,
      name: "Olivia Davis",
      major: "Education",
      field: "Education",
      location: "Tyre",
      experience: "Mid Level",
      skills: ["Teaching", "Planning", "Communication"],
      availability: "Available",
      cv: "",
      linkedin: "",
      github: "",
    },
    {
      id: 6,
      candidateId: 6,
      name: "James Wilson",
      major: "Healthcare",
      field: "Healthcare",
      location: "Remote",
      experience: "Experienced",
      skills: ["Patient Care", "Research", "Teamwork"],
      availability: "Available",
      cv: "",
      linkedin: "",
      github: "",
    },
  ];

  const { id } = useParams();

  const candidate = candidates.find((candidate) => candidate.id === Number(id));

  if (!candidate) {
    return (
      <div className="candidateNotFound">
        <h2>Candidate Not Found</h2>
        <button onClick={goBack}>Back to Candidates</button>
      </div>
    );
  }

  return (
    <div className="candidateProfilePage">
      <div className="candidateProfileHeader">
        <button className="backToCandidates" onClick={goBack}>
          ← Go Back 
        </button>

        <div className="candidateProfileIntro">
          <div className="candidateProfileAvatar">
            {candidate.name.charAt(0)}
          </div>

          <div>
            <h1>{candidate.name}</h1>
            <p>{candidate.major}</p>
            <span>📍 {candidate.location}</span>
          </div>

          <span className="profileAvailability">{candidate.availability}</span>
        </div>
      </div>

      <div className="candidateProfileContent">
        <section className="profileSection">
          <h2>About</h2>
          <p>
            {candidate.name} is a {candidate.major} professional interested in
            developing their career and exploring new opportunities.
          </p>
        </section>

        <section className="profileSection">
          <h2>Professional Information</h2>
          <div className="profileInfoGrid">
            <div>
              <strong>Professional Field</strong>
              <p>{candidate.field}</p>
            </div>

            <div>
              <strong>Experience Level</strong>
              <p>{candidate.experience}</p>
            </div>

            <div>
              <strong>Location</strong>
              <p>{candidate.location}</p>
            </div>

            <div>
              <strong>Availability</strong>
              <p>{candidate.availability}</p>
            </div>
          </div>
        </section>

        <section className="profileSection">
          <h2>Skills</h2>
          <div className="profileSkills">
            {candidate.skills.map((skill, index) => (
              <span key={index}>{skill}</span>
            ))}
          </div>
        </section>

        <section className="profileSection">
          <h2>Education</h2>
          <p>{candidate.major}</p>
        </section>

        <section className="profileSection">
          <h2>Curriculum Vitae (CV)</h2>

          {candidate.cv ? (
            <a
              href={candidate.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="profileDocumentLink"
            >
              View / Download CV (PDF)
            </a>
          ) : (
            <p>No CV uploaded yet.</p>
          )}
        </section>

        <section className="profileSection">
          <h2>Professional Profiles</h2>

          <div className="professionalLinks">
            {candidate.linkedin && (
              <a
                href={candidate.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn Profile ↗
              </a>
            )}

            {candidate.github && (
              <a
                href={candidate.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Profile ↗
              </a>
            )}

            {!candidate.linkedin && !candidate.github && (
              <p>No professional profiles provided.</p>
            )}
          </div>
        </section>

        <section className="profileSection">
          <h2>Projects & Experience</h2>
          <p>
            Project and professional experience details will be available here.
          </p>
        </section>

        <section className="profileContactSection">
          <h2>Interested in this candidate?</h2>
          <p>Connect with this candidate to discuss potential opportunities.</p>
          <button
            type="button"
            onClick={() => {
              setShowContactForm(!showContactForm);
              setContactSuccess(false);
            }}
          >
            Contact Candidate
          </button>
        </section>

        {showContactForm && (
          <section className="profileSection contactCandidateForm">
            <h2>Send a Meeting Request</h2>
            <p>
              Contact {candidate.name} to discuss a potential career
              opportunity.
            </p>

            {contactSuccess ? (
              <div className="contactSuccess" ref={contactSuccessRef}>
                Your meeting request has been submitted successfully!
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSuccess(true);
                }}
              >
                <div className="contactFormGroup">
                  <label>Company Name</label>
                  <input type="text" name="companyName" required />
                </div>

                <div className="contactFormGroup">
                  <label>Company Email</label>
                  <input type="email" name="email" required />
                </div>

                <div className="contactFormGroup">
                  <label>Meeting Date</label>
                  <input
                    type="date"
                    name="meetingDate"
                    min={new Date().toISOString().split("T")[0]}
                    required
                  />
                </div>

                <div className="contactFormGroup">
                  <label>Meeting Time</label>
                  <input type="time" name="meetingTime" required />
                </div>

                <div className="contactFormGroup">
                  <label>Message</label>
                  <textarea
                    name="message"
                    placeholder="Introduce your company and explain why you would like to meet..."
                    required
                  />
                </div>

                <button type="submit" className="sendMeetingRequest">
                  Send Meeting Request
                </button>
              </form>
            )}
          </section>
        )}
      </div>
    </div>
  );
}

export default CandidateProfile;

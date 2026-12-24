import { useNavigate } from "react-router-dom";
function DiscoverTalent() {
  const candidates = [
    {
      id: 1,
      name: "Sophia Williams",
      title: "Graphic Designer",
      major: "Graphic Design",
      skills: ["Photoshop", "Illustrator", "Figma"],
      image: "Public/images/Sophia Williams.jpg",
    },
    {
      id: 2,
      name: "Daniel Smith",
      title: "Frontend Developer",
      major: "Computer Science",
      skills: ["React", "JavaScript", "CSS"],
      image: "Public/images/Daniel Smith.jpeg",
    },
    {
      id: 3,
      name: "Emma Johnson",
      title: "Marketing Specialist",
      major: "Business Administration",
      skills: ["Marketing", "Communication", "SEO"],
      image: "Public/images/Emma Johnson.jpg",
    },
  ];
  const navigate = useNavigate();

  return (
    <section className="discoverSection">
      <p className="discoverLabel">MEET THE TALENT</p>

      <h2>Discover Your Next Great Hire.</h2>

      <p className="discoverDescription">
        Explore talented graduates from different fields, with the skills and
        creativity your company needs.
      </p>

      <div className="candidatesContainer">
        {candidates.map((candidate) => (
          <div className="candidateCard" key={candidate.id}>
            <img
              className="candidateImage"
              src={candidate.image}
              alt={candidate.name}
            />

            <div className="candidateContent">
              <h3>{candidate.name}</h3>

              <p className="candidateTitle">{candidate.title}</p>

              <p className="candidateMajor">{candidate.major}</p>

              <div className="candidateSkills">
                {candidate.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <button
                className="profileButton"
                onClick={() => navigate(`/job-seekers/${candidate.id}`)}
              >
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default DiscoverTalent;

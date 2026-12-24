import { useState } from "react";
import { useNavigate } from "react-router-dom";

function JobSeekers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedField, setSelectedField] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedExperience, setSelectedExperience] = useState("");

  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);

  const candidatesPerPage = 10;

  const candidates = [
    {
      id: 1,
      name: "Sophia Williams",
      major: "Graphic Design",
      field: "Design",
      location: "Beirut",
      experience: "Entry Level",
      skills: ["Photoshop", "Illustrator", "Branding"],
      availability: "Available",
    },
    {
      id: 2,
      name: "Daniel Smith",
      major: "Computer Science",
      field: "Technology",
      location: "Tyre",
      experience: "Mid Level",
      skills: ["React", "C#", "SQL"],
      availability: "Available",
    },
    {
      id: 3,
      name: "Emma Johnson",
      major: "Business Administration",
      field: "Business",
      location: "Sidon",
      experience: "Entry Level",
      skills: ["Management", "Communication", "Marketing"],
      availability: "Available",
    },
    {
      id: 4,
      name: "Michael Brown",
      major: "Mechanical Engineering",
      field: "Engineering",
      location: "Beirut",
      experience: "Experienced",
      skills: ["AutoCAD", "Design", "Problem Solving"],
      availability: "Available",
    },
    {
      id: 5,
      name: "Olivia Davis",
      major: "Education",
      field: "Education",
      location: "Tyre",
      experience: "Mid Level",
      skills: ["Teaching", "Planning", "Communication"],
      availability: "Available",
    },
    {
      id: 6,
      name: "James Wilson",
      major: "Healthcare",
      field: "Healthcare",
      location: "Remote",
      experience: "Experienced",
      skills: ["Patient Care", "Research", "Teamwork"],
      availability: "Available",
    },
  ];

  const filteredCandidates = candidates.filter((candidate) => {
    const matchesSearch =
      candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.major.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.skills.some((skill) =>
        skill.toLowerCase().includes(searchTerm.toLowerCase()),
      );

    const matchesField =
      selectedField === "" || candidate.field === selectedField;

    const matchesLocation =
      selectedLocation === "" || candidate.location === selectedLocation;

    const matchesExperience =
      selectedExperience === "" || candidate.experience === selectedExperience;

    return (
      matchesSearch && matchesField && matchesLocation && matchesExperience
    );
  });

  const totalPages = Math.ceil(filteredCandidates.length / candidatesPerPage);

  const indexOfLastCandidate = currentPage * candidatesPerPage;
  const indexOfFirstCandidate = indexOfLastCandidate - candidatesPerPage;

  const currentCandidates = filteredCandidates.slice(
    indexOfFirstCandidate,
    indexOfLastCandidate,
  );

  return (
    <div className="jobSeekersPage">
      {/* Hero Section */}
      <section className="jobSeekersHero">
        <div className="jobSeekersHeroContent">
          <h1>
            Discover Exceptional<span> Talent </span>
          </h1>

          <p>
            Find skilled professionals, explore their projects, and connect with
            your next great hire.
          </p>
        </div>
      </section>

      {/* Candidates Section */}
      <section className="jobSeekersContent">
        <div className="jobSeekersHeader">
          <div>
            <h2>Explore Candidates</h2>
            <p>Discover professionals ready for their next opportunity.</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="jobSeekersSearch">
          <input
            type="text"
            placeholder="Search by name, skill, or profession..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
          <button type="button">Search</button>
        </div>

        {/* Candidate Filters */}
        <div className="jobSeekersFilters">
          <select
            value={selectedField}
            onChange={(e) => {
              setSelectedField(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">All Professional Fields</option>
            <option value="Technology">Technology</option>
            <option value="Design">Design & Creativity</option>
            <option value="Business">Business & Management</option>
            <option value="Education">Education</option>
            <option value="Engineering">Engineering</option>
            <option value="Healthcare">Healthcare</option>
          </select>

          <select
            value={selectedLocation}
            onChange={(e) => {
              setSelectedLocation(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">All Locations</option>
            <option value="Beirut">Beirut</option>
            <option value="Tyre">Tyre</option>
            <option value="Sidon">Sidon</option>
            <option value="Remote">Remote</option>
          </select>

          <select
            value={selectedExperience}
            onChange={(e) => {
              setSelectedExperience(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">All Experience Levels</option>
            <option value="Entry Level">Entry Level</option>
            <option value="Mid Level">Mid Level</option>
            <option value="Experienced">Experienced</option>
          </select>

          <button
            type="button"
            className="clearFiltersButton"
            onClick={() => {
              setSearchTerm("");
              setSelectedField("");
              setSelectedLocation("");
              setSelectedExperience("");
              setCurrentPage(1);
            }}
          >
            Clear Filters
          </button>
        </div>

        {/* Candidates Results */}
        <div className="candidateResultsHeader">
          <h2>Available Candidates</h2>
          <span>{filteredCandidates.length} Candidates Found</span>
        </div>

        <div className="candidatesGrid">
          {currentCandidates.map((candidate) => (
            <div className="candidateCard" key={candidate.id}>
              <div className="candidateCardHeader">
                <div className="candidateAvatar">
                  {candidate.name.charAt(0)}
                </div>

                <span className="candidateAvailability">
                  {candidate.availability}
                </span>
              </div>

              <h3>{candidate.name}</h3>

              <p className="candidateMajor">{candidate.major}</p>

              <div className="candidateInfo">
                <span>📍 {candidate.location}</span>
                <span>💼 {candidate.experience}</span>
              </div>

              <div className="candidateSkills">
                {candidate.skills.map((skill, index) => (
                  <span key={index}>{skill}</span>
                ))}
              </div>

              <button
                className="viewCandidateButton"
                onClick={() => navigate(`/job-seekers/${candidate.id}`)}
              >
                View Profile
              </button>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="jobsPagination">
            <button
              type="button"
              className="paginationArrow"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
              <button
                type="button"
                key={index + 1}
                className={currentPage === index + 1 ? "activePage" : ""}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button
              type="button"
              className="paginationArrow"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default JobSeekers;

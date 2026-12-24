import { useState } from "react";

function JobSeekerProfile() {
  const [showEditModal, setShowEditModal] = useState(false);
  const [cvFile, setCvFile] = useState(null);
  const [editingLink, setEditingLink] = useState(null);
  const [linkInput, setLinkInput] = useState("");
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Project Title",
      description:
        "Write a short description explaining the project, your contribution, and what you achieved.",
      skills: ["React", "JavaScript"],
      link: "https://projecttitle.com",
    },
    {
      id: 2,
      title: "Creative Project",
      description:
        "Showcase another project, design, research work, or practical achievement.",
      skills: ["Design", "Creativity"],
      link: "https://creativeproject.com",
    },
  ]);

  const [showProjectModal, setShowProjectModal] = useState(false);

  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    skills: "",
    link: "",
  });
  const [socialLinks, setSocialLinks] = useState({
    linkedin: "",
    github: "",
  });

  const [profile, setProfile] = useState({
    fullName: "Job Seeker Name",
    jobTitle: "Your Professional Title",
    email: "jobseeker@example.com",
    phone: "+961 XX XXX XXX",
    location: "Lebanon",
    about:
      "Write a short professional introduction describing your background, interests, skills, and career goals.",
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setShowEditModal(false);
  };

  const handleCVUpload = (e) => {
    const file = e.target.files[0];

    if (file && file.type === "application/pdf") {
      setCvFile(file);
    } else {
      alert("Please upload a PDF file.");
    }

    e.target.value = "";
  };

  const handleOpenLinkModal = (platform) => {
    setEditingLink(platform);
    setLinkInput(socialLinks[platform]);
  };

  const handleSaveLink = (e) => {
    e.preventDefault();

    setSocialLinks((prev) => ({
      ...prev,
      [editingLink]: linkInput,
    }));

    setEditingLink(null);
    setLinkInput("");
  };

  const handleRemoveLink = (platform) => {
    setSocialLinks((prev) => ({
      ...prev,
      [platform]: "",
    }));
  };

  const handleProjectChange = (e) => {
    const { name, value } = e.target;

    setNewProject((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddProject = (e) => {
    e.preventDefault();

    const project = {
      id: Date.now(),
      title: newProject.title,
      description: newProject.description,
      skills: newProject.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
      link: newProject.link,
    };

    setProjects((prev) => [...prev, project]);

    setNewProject({
      title: "",
      description: "",
      skills: "",
      link: "",
    });

    setShowProjectModal(false);
  };

  const handleRemoveProject = (id) => {
    setProjects((prev) => prev.filter((project) => project.id !== id));
  };

  return (
    <div className="jobSeekerProfile">
      <div className="profilePageHeader">
        <div>
          <h2>My Professional Profile</h2>
          <p>
            Build your professional identity and help companies discover your
            potential.
          </p>
        </div>

        <button
          className="editProfileBtn"
          onClick={() => setShowEditModal(true)}
        >
          Edit Profile
        </button>
      </div>
      {/* Personal Information */}
      <div className="profileSection">
        <div className="profileSectionHeader">
          <div>
            <h3>Personal Information</h3>
            <p>Your basic information and professional introduction.</p>
          </div>
        </div>

        <div className="profilePersonalInfo">
          <div className="profileAvatar">JS</div>

          <div className="profileDetails">
            <h2>{profile.fullName}</h2>
            <p className="profileJobTitle">{profile.jobTitle}</p>
            <p className="profileLocation">{profile.location}</p>
          </div>
        </div>

        <div className="profileInfoGrid">
          <div>
            <label>Full Name</label>
            <p>{profile.fullName}</p>
          </div>

          <div>
            <label>Email Address</label>
            <p>{profile.email}</p>
          </div>

          <div>
            <label>Phone Number</label>
            <p>{profile.phone}</p>
          </div>

          <div>
            <label>Location</label>
            <p>{profile.location}</p>
          </div>
        </div>

        <div className="profileAbout">
          <label>About Me</label>
          <p>{profile.about}</p>
        </div>
      </div>
      {/* Education */}
      <div className="profileSection">
        <div className="profileSectionHeader">
          <div>
            <h3>Education</h3>
            <p>Academic background and qualifications.</p>
          </div>
        </div>

        <div className="profileTimeline">
          <div className="profileTimelineItem">
            <div className="timelineDot"></div>

            <div>
              <h4>Bachelor's Degree in Computer Science</h4>
              <p className="timelineInstitution">University Name</p>
              <span>2023 – 2027</span>
              <p className="timelineDescription">
                Add a short description of your studies, achievements, or
                relevant coursework.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Experience */}
      <div className="profileSection">
        <div className="profileSectionHeader">
          <div>
            <h3>Experience</h3>
            <p>
              Showcase your work experience, internships, and practical
              training.
            </p>
          </div>
        </div>

        <div className="profileTimeline">
          <div className="profileTimelineItem">
            <div className="timelineDot"></div>

            <div>
              <h4>Job Position / Internship Title</h4>
              <p className="timelineInstitution">Company Name</p>
              <span>June 2026 – August 2026</span>

              <p className="timelineDescription">
                Describe your responsibilities, the tasks you completed, and the
                skills you developed during this experience.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Skills */}
      <div className="profileSection">
        <div className="profileSectionHeader">
          <div>
            <h3>Skills & Expertise</h3>
            <p>Highlight your abilities and areas of expertise.</p>
          </div>
        </div>

        <div className="profileSkills">
          <span>React.js</span>
          <span>JavaScript</span>
          <span>C#</span>
          <span>ASP.NET Core</span>
          <span>SQL</span>
          <span>Problem Solving</span>
          <span>Teamwork</span>
        </div>
      </div>
      {/* CV and Social Links */}
      <div className="profileSection">
        <div className="profileSectionHeader">
          <div>
            <h3>CV & Social Links</h3>
            <p>Share your resume and professional online presence.</p>
          </div>
        </div>

        <div className="profileLinks">
          <div className="profileLinkItem">
            <div className="profileLinkIcon">📄</div>

            <div>
              <h4>My Resume / CV</h4>
              <p>
                {cvFile
                  ? cvFile.name
                  : "Upload your CV to help companies learn more about you."}
              </p>
            </div>

            <input
              type="file"
              id="cvUpload"
              accept=".pdf,application/pdf"
              onChange={handleCVUpload}
              hidden
            />

            <label htmlFor="cvUpload" className="profileLinkBtn">
              {cvFile ? "Replace CV" : "Upload CV"}
            </label>

            {cvFile && (
              <button
                className="profileLinkBtn"
                onClick={() => setCvFile(null)}
                type="button"
              >
                Remove
              </button>
            )}
          </div>

          <div className="profileLinkItem">
            <div className="profileLinkIcon">in</div>

            <div>
              <h4>LinkedIn</h4>
              <p>{socialLinks.linkedin || "No LinkedIn profile added yet."}</p>
            </div>

            <button
              className="profileLinkBtn"
              onClick={() => handleOpenLinkModal("linkedin")}
            >
              {socialLinks.linkedin ? "Edit Link" : "Add Link"}
            </button>

            {socialLinks.linkedin && (
              <>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="profileLinkBtn"
                >
                  Open
                </a>

                <button
                  className="profileLinkBtn"
                  onClick={() => handleRemoveLink("linkedin")}
                >
                  Remove
                </button>
              </>
            )}
          </div>

          <div className="profileLinkItem">
            <div className="profileLinkIcon">⌘</div>

            <div>
              <h4>GitHub / Portfolio</h4>
              <p>{socialLinks.github || "No portfolio link added yet."}</p>
            </div>

            <button
              className="profileLinkBtn"
              onClick={() => handleOpenLinkModal("github")}
            >
              {socialLinks.github ? "Edit Link" : "Add Link"}
            </button>

            {socialLinks.github && (
              <>
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="profileLinkBtn"
                >
                  Open
                </a>

                <button
                  className="profileLinkBtn"
                  onClick={() => handleRemoveLink("github")}
                >
                  Remove
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      {/* Projects */}
      <div className="profileSection">
        <div className="profileSectionHeader">
          <div>
            <h3>Projects & Portfolio</h3>
            <p>
              Demonstrate your abilities through projects and practical work.
            </p>
          </div>

          <button
            className="addProjectBtn"
            onClick={() => setShowProjectModal(true)}
          >
            + Add Project
          </button>
        </div>

        <div className="profileProjects">
          {projects.map((project) => (
            <div className="profileProjectCard" key={project.id}>
              <div className="projectCardIcon">💻</div>

              <div>
                <h4>{project.title}</h4>
                <p>{project.description}</p>

                <div className="profileSkills">
                  {project.skills.map((skill, index) => (
                    <span key={index}>{skill}</span>
                  ))}
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="projectLink"
                  >
                    View Project →
                  </a>
                )}
                <br />
                <br />
                <button
                  className="profileLinkBtn"
                  type="button"
                  onClick={() => handleRemoveProject(project.id)}
                >
                  Remove Project
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showEditModal && (
        <div className="profileModalOverlay">
          <div className="profileModal">
            <div className="profileModalHeader">
              <div>
                <h2>Edit Personal Information</h2>
                <p>Update your professional profile details.</p>
              </div>

              <button
                className="closeModalBtn"
                onClick={() => setShowEditModal(false)}
              >
                ×
              </button>
            </div>

            <form className="profileEditForm" onSubmit={handleSaveProfile}>
              <div className="profileFormGroup">
                <label>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={profile.fullName}
                  onChange={handleProfileChange}
                  placeholder="Enter your full name"
                />
              </div>

              <div className="profileFormGroup">
                <label>Professional Title</label>
                <input
                  type="text"
                  name="jobTitle"
                  value={profile.jobTitle}
                  onChange={handleProfileChange}
                  placeholder="e.g. Graphic Designer"
                />
              </div>

              <div className="profileFormGroup">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                  placeholder="Enter your email"
                />
              </div>

              <div className="profileFormGroup">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleProfileChange}
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="profileFormGroup">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={profile.location}
                  onChange={handleProfileChange}
                  placeholder="Enter your location"
                />
              </div>

              <div className="profileFormGroup">
                <label>About Me</label>
                <textarea
                  name="about"
                  value={profile.about}
                  onChange={handleProfileChange}
                  rows="4"
                  placeholder="Write a short professional introduction..."
                />
              </div>

              <div className="profileModalActions">
                <button
                  type="button"
                  className="cancelModalBtn"
                  onClick={() => setShowEditModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="saveProfileBtn">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {editingLink && (
        <div className="profileModalOverlay">
          <div className="profileModal linkModal">
            <div className="profileModalHeader">
              <div>
                <h2>
                  {editingLink === "linkedin"
                    ? "LinkedIn Profile"
                    : "GitHub / Portfolio"}
                </h2>
                <p>Enter your professional profile URL.</p>
              </div>

              <button
                className="closeModalBtn"
                onClick={() => setEditingLink(null)}
                type="button"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSaveLink} className="profileEditForm">
              <div className="profileFormGroup">
                <label>Profile URL</label>

                <input
                  type="url"
                  value={linkInput}
                  onChange={(e) => setLinkInput(e.target.value)}
                  placeholder="https://..."
                  required
                />
              </div>

              <div className="profileModalActions">
                <button
                  type="button"
                  className="cancelModalBtn"
                  onClick={() => setEditingLink(null)}
                >
                  Cancel
                </button>

                <button type="submit" className="saveProfileBtn">
                  Save Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showProjectModal && (
        <div className="profileModalOverlay">
          <div className="profileModal">
            <div className="profileModalHeader">
              <div>
                <h2>Add New Project</h2>
                <p>Showcase your work and achievements.</p>
              </div>

              <button
                className="closeModalBtn"
                type="button"
                onClick={() => setShowProjectModal(false)}
              >
                ×
              </button>
            </div>

            <form className="profileEditForm" onSubmit={handleAddProject}>
              <div className="profileFormGroup">
                <label>Project Title</label>
                <input
                  type="text"
                  name="title"
                  value={newProject.title}
                  onChange={handleProjectChange}
                  placeholder="Enter project title"
                  required
                />
              </div>

              <div className="profileFormGroup">
                <label>Project Link</label>
                <input
                  type="url"
                  name="link"
                  value={newProject.link}
                  onChange={handleProjectChange}
                  placeholder="https://..."
                />
              </div>

              <div className="profileFormGroup">
                <label>Description</label>
                <textarea
                  name="description"
                  value={newProject.description}
                  onChange={handleProjectChange}
                  rows="4"
                  placeholder="Describe your project..."
                  required
                />
              </div>

              <div className="profileFormGroup">
                <label>Skills / Tools</label>
                <input
                  type="text"
                  name="skills"
                  value={newProject.skills}
                  onChange={handleProjectChange}
                  placeholder="React, JavaScript, UI Design..."
                />
              </div>

              <div className="profileModalActions">
                <button
                  type="button"
                  className="cancelModalBtn"
                  onClick={() => setShowProjectModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="saveProfileBtn">
                  Add Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default JobSeekerProfile;

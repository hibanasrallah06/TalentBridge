import { useState, useEffect } from "react";

function JobSeekerProfile() {
  const [showEditModal, setShowEditModal] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState(
    () => localStorage.getItem("jobSeekerProfilePhoto") || "",
  );
  const [cvFile, setCvFile] = useState(null);
  const [editingLink, setEditingLink] = useState(null);
  const [linkInput, setLinkInput] = useState("");
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [projects, setProjects] = useState([]);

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
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    about: "",
  });

  const [education, setEducation] = useState([]);

  const [showEducationModal, setShowEducationModal] = useState(false);
  const [editingEducationId, setEditingEducationId] = useState(null);

  const [newEducation, setNewEducation] = useState({
    degree: "",
    institution: "",
    period: "",
    description: "",
  });

  const [experience, setExperience] = useState([]);

  const [skills, setSkills] = useState([]);

  const [newSkill, setNewSkill] = useState("");

  const [cvUploaded, setCvUploaded] = useState(
    () => localStorage.getItem("jobSeekerCVUploaded") === "true",
  );

  useEffect(() => {
    const profileData = {
      profile,
      education,
      experience,
      skills,
      projects,
      socialLinks,
      cvUploaded,
    };

    localStorage.setItem("jobSeekerProfileData", JSON.stringify(profileData));
  }, [
    profile,
    education,
    experience,
    skills,
    projects,
    socialLinks,
    cvUploaded,
  ]);

  useEffect(() => {
    localStorage.setItem("jobSeekerCVUploaded", String(cvUploaded));
  }, [cvUploaded]);

  const handleAddSkill = (e) => {
    e.preventDefault();

    const skill = newSkill.trim();

    if (
      skill &&
      !skills.some((item) => item.toLowerCase() === skill.toLowerCase())
    ) {
      setSkills((prev) => [...prev, skill]);
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkills((prev) => prev.filter((skill) => skill !== skillToRemove));
  };

  const [showExperienceModal, setShowExperienceModal] = useState(false);
  const [editingExperienceId, setEditingExperienceId] = useState(null);

  const [newExperience, setNewExperience] = useState({
    position: "",
    company: "",
    period: "",
    description: "",
  });

  const handleExperienceChange = (e) => {
    const { name, value } = e.target;

    setNewExperience((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveExperience = (e) => {
    e.preventDefault();

    if (editingExperienceId) {
      setExperience((prev) =>
        prev.map((item) =>
          item.id === editingExperienceId
            ? { ...item, ...newExperience }
            : item,
        ),
      );
    } else {
      setExperience((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...newExperience,
        },
      ]);
    }

    setNewExperience({
      position: "",
      company: "",
      period: "",
      description: "",
    });

    setEditingExperienceId(null);
    setShowExperienceModal(false);
  };

  const handleEditExperience = (item) => {
    setEditingExperienceId(item.id);
    setNewExperience({
      position: item.position,
      company: item.company,
      period: item.period,
      description: item.description,
    });

    setShowExperienceModal(true);
  };

  const handleRemoveExperience = (id) => {
    setExperience((prev) => prev.filter((item) => item.id !== id));
  };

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
      setCvUploaded(true);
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

    const projectData = {
      title: newProject.title,
      description: newProject.description,
      skills: newProject.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
      link: newProject.link,
    };

    if (editingProjectId) {
      // Update existing project
      setProjects((prev) =>
        prev.map((project) =>
          project.id === editingProjectId
            ? { ...project, ...projectData }
            : project,
        ),
      );
    } else {
      // Add new project
      setProjects((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...projectData,
        },
      ]);
    }

    // Reset form
    setNewProject({
      title: "",
      description: "",
      skills: "",
      link: "",
    });

    setEditingProjectId(null);
    setShowProjectModal(false);
  };

  const handleRemoveProject = (id) => {
    setProjects((prev) => prev.filter((project) => project.id !== id));
  };

  const handleEditProject = (project) => {
    setEditingProjectId(project.id);

    setNewProject({
      title: project.title,
      description: project.description,
      skills: project.skills.join(", "),
      link: project.link,
    });

    setShowProjectModal(true);
  };

  const handleEducationChange = (e) => {
    const { name, value } = e.target;

    setNewEducation((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveEducation = (e) => {
    e.preventDefault();

    if (editingEducationId) {
      setEducation((prev) =>
        prev.map((item) =>
          item.id === editingEducationId ? { ...item, ...newEducation } : item,
        ),
      );
    } else {
      setEducation((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...newEducation,
        },
      ]);
    }

    setNewEducation({
      degree: "",
      institution: "",
      period: "",
      description: "",
    });

    setEditingEducationId(null);
    setShowEducationModal(false);
  };

  const handleEditEducation = (item) => {
    setEditingEducationId(item.id);
    setNewEducation({
      degree: item.degree,
      institution: item.institution,
      period: item.period,
      description: item.description,
    });

    setShowEducationModal(true);
  };

  const handleRemoveEducation = (id) => {
    setEducation((prev) => prev.filter((item) => item.id !== id));
  };

  const handleProfilePhotoUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Please choose an image smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      const imageData = reader.result;

      setProfilePhoto(imageData);
      localStorage.setItem("jobSeekerProfilePhoto", imageData);

      window.dispatchEvent(new Event("profilePhotoUpdated"));
    };

    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleRemoveProfilePhoto = () => {
    setProfilePhoto("");
    localStorage.removeItem("jobSeekerProfilePhoto");

    window.dispatchEvent(new Event("profilePhotoUpdated"));
  };

  return (
    <div className="jobSeekerProfile">
      <div className="profilePageHeader">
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
          <div className="profileAvatarContainer">
            <div className="profileAvatar">
              {profilePhoto ? <img src={profilePhoto} alt="Profile" /> : "JS"}
            </div>

            <div className="profilePhotoActions">
              <label htmlFor="profilePhotoUpload" className="profileLinkBtn">
                {profilePhoto ? "Change Photo" : "Upload Photo"}
              </label>

              <input
                type="file"
                id="profilePhotoUpload"
                accept="image/*"
                onChange={handleProfilePhotoUpload}
                hidden
              />

              {profilePhoto && (
                <button
                  type="button"
                  className="profileLinkBtn"
                  onClick={handleRemoveProfilePhoto}
                >
                  Remove
                </button>
              )}
            </div>
          </div>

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

          <button
            className="addProjectBtn"
            onClick={() => {
              setEditingEducationId(null);
              setNewEducation({
                degree: "",
                institution: "",
                period: "",
                description: "",
              });
              setShowEducationModal(true);
            }}
          >
            + Add Education
          </button>
        </div>

        <div className="profileTimeline">
          {education.map((item) => (
            <div className="profileTimelineItem" key={item.id}>
              <div className="timelineDot"></div>

              <div>
                <h4>{item.degree}</h4>
                <p className="timelineInstitution">{item.institution}</p>
                <span>{item.period}</span>

                <p className="timelineDescription">{item.description}</p>

                <button
                  className="profileLinkBtn"
                  onClick={() => handleEditEducation(item)}
                >
                  Edit
                </button>

                <button
                  className="profileLinkBtn"
                  onClick={() => handleRemoveEducation(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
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

          <button
            className="addProjectBtn"
            onClick={() => {
              setEditingExperienceId(null);
              setNewExperience({
                position: "",
                company: "",
                period: "",
                description: "",
              });
              setShowExperienceModal(true);
            }}
          >
            + Add Experience
          </button>
        </div>

        <div className="profileTimeline">
          {experience.map((item) => (
            <div className="profileTimelineItem" key={item.id}>
              <div className="timelineDot"></div>

              <div>
                <h4>{item.position}</h4>
                <p className="timelineInstitution">{item.company}</p>
                <span>{item.period}</span>

                <p className="timelineDescription">{item.description}</p>

                <button
                  className="profileLinkBtn"
                  onClick={() => handleEditExperience(item)}
                >
                  Edit
                </button>

                <button
                  className="profileLinkBtn"
                  onClick={() => handleRemoveExperience(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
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

        <form className="addSkillForm" onSubmit={handleAddSkill}>
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            placeholder="Enter a skill..."
          />

          <button type="submit" className="addProjectBtn">
            + Add Skill
          </button>
        </form>

        <div className="profileSkills">
          {skills.map((skill, index) => (
            <span className="skillItem" key={index}>
              {skill}

              <button
                type="button"
                onClick={() => handleRemoveSkill(skill)}
                aria-label={`Remove ${skill}`}
              >
                ×
              </button>
            </span>
          ))}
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
                onClick={() => {
                  setCvFile(null);
                  setCvUploaded(false);
                }}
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
            onClick={() => {
              setEditingProjectId(null);

              setNewProject({
                title: "",
                description: "",
                skills: "",
                link: "",
              });

              setShowProjectModal(true);
            }}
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
                <br />
                <button
                  className="profileLinkBtn"
                  type="button"
                  onClick={() => handleRemoveProject(project.id)}
                >
                  Remove Project
                </button>
                <button
                  type="button"
                  onClick={() => handleEditProject(project)}
                  className="profileLinkBtn"
                >
                  Edit Project
                </button>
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
                <h2>{editingProjectId ? "Edit Project" : "Add New Project"}</h2>
                <p>Showcase your work and achievements.</p>
              </div>

              <button
                className="closeModalBtn"
                type="button"
                onClick={() => {
                  setShowProjectModal(false);
                  setEditingProjectId(null);
                }}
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
                  onClick={() => {
                    setShowProjectModal(false);
                    setEditingProjectId(null);
                  }}
                >
                  Cancel
                </button>

                <button type="submit" className="saveProfileBtn">
                  {editingProjectId ? "Save Changes" : "Add Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Education Modal */}
      {showEducationModal && (
        <div className="profileModalOverlay">
          <div className="profileModal">
            <div className="profileModalHeader">
              <div>
                <h2>
                  {editingEducationId ? "Edit Education" : "Add Education"}
                </h2>
                <p>Enter your academic information.</p>
              </div>

              <button
                className="closeModalBtn"
                type="button"
                onClick={() => {
                  setShowEducationModal(false);
                  setEditingEducationId(null);
                }}
              >
                ×
              </button>
            </div>

            <form className="profileEditForm" onSubmit={handleSaveEducation}>
              <div className="profileFormGroup">
                <label>Degree</label>
                <input
                  name="degree"
                  value={newEducation.degree}
                  onChange={handleEducationChange}
                  placeholder="e.g. Bachelor's Degree in Computer Science"
                  required
                />
              </div>

              <div className="profileFormGroup">
                <label>Institution</label>
                <input
                  name="institution"
                  value={newEducation.institution}
                  onChange={handleEducationChange}
                  placeholder="University or institution name"
                  required
                />
              </div>

              <div className="profileFormGroup">
                <label>Period</label>
                <input
                  name="period"
                  value={newEducation.period}
                  onChange={handleEducationChange}
                  placeholder="e.g. 2023 – 2027"
                  required
                />
              </div>

              <div className="profileFormGroup">
                <label>Description</label>
                <textarea
                  name="description"
                  value={newEducation.description}
                  onChange={handleEducationChange}
                  rows="4"
                  placeholder="Describe your studies and achievements..."
                />
              </div>

              <div className="profileModalActions">
                <button
                  type="button"
                  className="cancelModalBtn"
                  onClick={() => {
                    setShowEducationModal(false);
                    setEditingEducationId(null);
                  }}
                >
                  Cancel
                </button>

                <button type="submit" className="saveProfileBtn">
                  {editingEducationId ? "Save Changes" : "Add Education"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Experience Modal */}
      {showExperienceModal && (
        <div className="profileModalOverlay">
          <div className="profileModal">
            <div className="profileModalHeader">
              <div>
                <h2>
                  {editingExperienceId ? "Edit Experience" : "Add Experience"}
                </h2>
                <p>Enter your professional experience.</p>
              </div>

              <button
                className="closeModalBtn"
                type="button"
                onClick={() => {
                  setShowExperienceModal(false);
                  setEditingExperienceId(null);
                }}
              >
                ×
              </button>
            </div>

            <form className="profileEditForm" onSubmit={handleSaveExperience}>
              <div className="profileFormGroup">
                <label>Position</label>
                <input
                  name="position"
                  value={newExperience.position}
                  onChange={handleExperienceChange}
                  placeholder="e.g. Frontend Developer Intern"
                  required
                />
              </div>

              <div className="profileFormGroup">
                <label>Company</label>
                <input
                  name="company"
                  value={newExperience.company}
                  onChange={handleExperienceChange}
                  placeholder="Company name"
                  required
                />
              </div>

              <div className="profileFormGroup">
                <label>Period</label>
                <input
                  name="period"
                  value={newExperience.period}
                  onChange={handleExperienceChange}
                  placeholder="e.g. June 2026 – August 2026"
                  required
                />
              </div>

              <div className="profileFormGroup">
                <label>Description</label>
                <textarea
                  name="description"
                  value={newExperience.description}
                  onChange={handleExperienceChange}
                  rows="4"
                  placeholder="Describe your responsibilities..."
                />
              </div>

              <div className="profileModalActions">
                <button
                  type="button"
                  className="cancelModalBtn"
                  onClick={() => {
                    setShowExperienceModal(false);
                    setEditingExperienceId(null);
                  }}
                >
                  Cancel
                </button>

                <button type="submit" className="saveProfileBtn">
                  {editingExperienceId ? "Save Changes" : "Add Experience"}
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

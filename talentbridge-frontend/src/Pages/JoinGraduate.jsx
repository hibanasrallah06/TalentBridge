import { useState } from "react";
import { Link } from "react-router-dom";

function JoinGraduate() {
  const [selectedMajor, setSelectedMajor] = useState("");
  const [otherMajor, setOtherMajor] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const form = e.target;

    // Required fields
    const requiredFields = [
      { name: "fullname", label: "Full Name" },
      { name: "email", label: "Email" },
      { name: "phone", label: "Phone Number" },
      { name: "password", label: "Password" },
      { name: "confirmPassword", label: "Confirm Password" },
      { name: "university", label: "University" },
      { name: "graduationYear", label: "Graduation Year" },
      { name: "educationLevel", label: "Education Level" },
      { name: "skills", label: "Skills" },
      { name: "cv", label: "CV" },
    ];

    for (const field of requiredFields) {
      const input = form.elements[field.name];

      if (!input || !input.value.trim()) {
        setError(`${field.label} is required.`);
        input?.focus();
        return;
      }
    }

    // Check Major
    if (!selectedMajor) {
      setError("Please select your Major.");
      return;
    }

    if (selectedMajor === "Other" && !otherMajor.trim()) {
      setError("Please enter your Major.");
      return;
    }

    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      form.password.focus();
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      form.confirmPassword.focus();
      return;
    }

    // Check major
    if (selectedMajor === "Other" && !otherMajor.trim()) {
      setError("Please enter your major.");
      return;
    }

    // Check graduation year
    const graduationYear = Number(form.graduationYear.value);
    const currentYear = new Date().getFullYear();

    if (graduationYear < 1950 || graduationYear > currentYear + 10) {
      setError("Please enter a valid graduation year.");
      return;
    }

    // Check profile picture
    const profilePicture = form.profilePicture.files[0];

    if (profilePicture) {
      const allowedImages = ["image/jpeg", "image/png"];

      if (!allowedImages.includes(profilePicture.type)) {
        setError("Profile picture must be JPG or PNG.");
        return;
      }

      if (profilePicture.size > 2 * 1024 * 1024) {
        setError("Profile picture must not exceed 2 MB.");
        return;
      }
    }

    // Check CV
    const cv = form.cv.files[0];

    if (!cv) {
      setError("Please upload your CV.");
      return;
    }

    if (cv.type !== "application/pdf") {
      setError("Your CV must be a PDF file.");
      return;
    }

    if (cv.size > 5 * 1024 * 1024) {
      setError("Your CV must not exceed 5 MB.");
      return;
    }

    setSuccess("Your information is valid! You can now continue.");
  };

  return (
    <div className="graduatePage">
      <div className="graduateContent">
        {/* INTRODUCTION */}
        <div className="graduateIntro">
          <br />
          <h2>Create Your Graduate Account</h2>

          <span>
            Build your profile, showcase your skills, and connect with companies
            looking for talented people like you.
          </span>
        </div>

        {/* REGISTRATION FORM */}
        <form className="graduateForm" onSubmit={handleSubmit} noValidate>
          {/* PERSONAL INFORMATION */}
          <h3>Personal Information</h3>

          <div className="graduateFields">
            <div className="formGroup">
              <label>Full Name</label>
              <input
                type="text"
                name="fullname"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="formGroup">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="formGroup">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div className="formGroup">
              <label>Profile Picture (Optional)</label>
              <input
                type="file"
                name="profilePicture"
                accept="image/png, image/jpeg"
                className="profilePictureInput"
              />
              <small>Upload a JPG or PNG image. Maximum size: 2 MB.</small>
            </div>

            <div className="formGroup">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Create a password"
                minLength="8"
                required
              />
              <small>Minimum 8 characters.</small>
            </div>

            <div className="formGroup">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                minLength="8"
                required
              />
            </div>
          </div>

          {/* EDUCATION */}
          <h3>Education</h3>

          <div className="graduateFields">
            <div className="formGroup">
              <label>Field of Study / Major</label>

              <select
                name="major"
                value={selectedMajor}
                onChange={(e) => setSelectedMajor(e.target.value)}
                required
              >
                <option value="" disabled>
                  Select your major
                </option>

                <optgroup label="Technology & Computer Science">
                  <option value="Computer Science">Computer Science</option>
                  <option value="Computer Engineering">
                    Computer Engineering
                  </option>
                  <option value="Information Technology">
                    Information Technology
                  </option>
                  <option value="Software Engineering">
                    Software Engineering
                  </option>
                  <option value="Cybersecurity">Cybersecurity</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Artificial Intelligence">
                    Artificial Intelligence
                  </option>
                </optgroup>

                <optgroup label="Business & Management">
                  <option value="Business Administration">
                    Business Administration
                  </option>
                  <option value="Accounting">Accounting</option>
                  <option value="Finance">Finance</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Human Resources">Human Resources</option>
                  <option value="Economics">Economics</option>
                </optgroup>

                <optgroup label="Design & Arts">
                  <option value="Graphic Design">Graphic Design</option>
                  <option value="Interior Design">Interior Design</option>
                  <option value="Architecture">Architecture</option>
                  <option value="Fine Arts">Fine Arts</option>
                  <option value="Multimedia">Multimedia</option>
                </optgroup>

                <optgroup label="Education & Humanities">
                  <option value="Education">Education</option>
                  <option value="English Literature">English Literature</option>
                  <option value="Psychology">Psychology</option>
                  <option value="Languages">Languages</option>
                  <option value="History">History</option>
                </optgroup>

                <optgroup label="Engineering & Sciences">
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="Mechanical Engineering">
                    Mechanical Engineering
                  </option>
                  <option value="Electrical Engineering">
                    Electrical Engineering
                  </option>
                  <option value="Biology">Biology</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Physics">Physics</option>
                </optgroup>

                <optgroup label="Health & Medicine">
                  <option value="Medicine">Medicine</option>
                  <option value="Nursing">Nursing</option>
                  <option value="Pharmacy">Pharmacy</option>
                  <option value="Nutrition">Nutrition</option>
                  <option value="Public Health">Public Health</option>
                </optgroup>

                <option value="Other">Other</option>
              </select>

              {selectedMajor === "Other" && (
                <input
                  type="text"
                  name="otherMajor"
                  placeholder="Please enter your major"
                  value={otherMajor}
                  onChange={(e) => setOtherMajor(e.target.value)}
                  required
                />
              )}
            </div>

            <div className="formGroup">
              <label>University / Institution</label>
              <input
                type="text"
                name="university"
                placeholder="Enter your university/institution name"
                required
              />
            </div>

            <div className="formGroup">
              <label>Graduation Year</label>
              <input
                type="number"
                name="graduationYear"
                placeholder="e.g. 2026"
                min="1950"
                max={new Date().getFullYear() + 10}
                required
              />
            </div>

            <div className="formGroup">
              <label>Education Level</label>
              <select name="educationLevel" defaultValue="" required>
                <option value="" disabled>
                  Select your education level
                </option>
                <option value="bachelor">Bachelor's Degree</option>
                <option value="master">Master's Degree</option>
                <option value="phd">PhD</option>
                <option value="diploma">Diploma</option>
              </select>
            </div>
          </div>

          {/* PROFESSIONAL INFORMATION */}
          <h3>Professional Information</h3>

          <div className="graduateFields">
            <div className="formGroup fullWidth">
              <label>About Me (Optional)</label>
              <textarea
                name="bio"
                placeholder="Write a short introduction about yourself, your background, interests, and career goals..."
                rows="4"
                maxLength="500"
              />
              <small>
                Introduce yourself in a few sentences (maximum 500 characters).
              </small>
            </div>

            <div className="formGroup">
              <label>Skills</label>
              <input
                type="text"
                name="skills"
                placeholder="e.g. React, Photoshop, Communication"
                required
              />
              <small>Separate your skills with commas.</small>
            </div>

            <div className="formGroup">
              <label>LinkedIn Profile (Optional)</label>
              <input
                type="url"
                name="linkedin"
                placeholder="https://linkedin.com/in/yourprofile"
              />
            </div>

            <div className="formGroup">
              <label>GitHub / Portfolio (Optional)</label>
              <input
                type="url"
                name="portfolio"
                placeholder="Enter your GitHub/portfolio link"
              />
            </div>

            <div className="formGroup">
              <label>Upload Your CV</label>
              <input
                type="file"
                name="cv"
                accept=".pdf,application/pdf"
                required
              />
              <small>PDF format only. Maximum size: 5 MB.</small>
            </div>
          </div>

          {/* VALIDATION MESSAGES */}

          {error && <p className="formError">{error}</p>}

          {success && <p className="formSuccess">{success}</p>}

          {/* SUBMIT */}
          <button type="submit">Create Account</button>

          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default JoinGraduate;

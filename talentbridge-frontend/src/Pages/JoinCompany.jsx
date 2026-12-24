import { useState } from "react";
import { Link } from "react-router-dom";

function JoinCompany() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const form = e.target;

    // Required fields
    const requiredFields = [
      { name: "companyName", label: "Company Name" },
      { name: "email", label: "Company Email" },
      { name: "phone", label: "Phone Number" },
      { name: "industry", label: "Industry" },
      { name: "companySize", label: "Company Size" },
      { name: "location", label: "Company Location" },
      { name: "about", label: "About the Company" },
      { name: "password", label: "Password" },
      { name: "confirmPassword", label: "Confirm Password" },
    ];

    // Check empty fields
    for (const field of requiredFields) {
      const input = form.elements[field.name];

      if (!input || !input.value.trim()) {
        setError(`${field.label} is required.`);
        input?.focus();
        return;
      }
    }

    // Check password length
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      form.password.focus();
      return;
    }

    // Check matching passwords
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      form.confirmPassword.focus();
      return;
    }

    // Check company logo
    const companyLogo = form.companyLogo.files[0];

    if (companyLogo) {
      const allowedImages = ["image/jpeg", "image/png"];

      if (!allowedImages.includes(companyLogo.type)) {
        setError("Company logo must be JPG or PNG.");
        return;
      }

      if (companyLogo.size > 2 * 1024 * 1024) {
        setError("Company logo must not exceed 2 MB.");
        return;
      }
    }

    // Check optional URLs
    const website = form.website.value.trim();
    const linkedin = form.linkedin.value.trim();

    if (website && !form.website.checkValidity()) {
      setError("Please enter a valid company website URL.");
      form.website.focus();
      return;
    }

    if (linkedin && !form.linkedin.checkValidity()) {
      setError("Please enter a valid LinkedIn URL.");
      form.linkedin.focus();
      return;
    }

    setSuccess("Your company information is valid! You can now continue.");
  };

  return (
    <div className="graduatePage">
      <div className="graduateContent">
        <div className="graduateIntro">
          <br />
          <h2>Create Your Company Account</h2>

          <span>
            Join TalentBridge, discover talented professionals, and connect with
            graduates who can help your company grow.
          </span>
        </div>

        <form className="graduateForm" onSubmit={handleSubmit} noValidate>
          <h3>Company Information</h3>

          {/* Company Information Section */}
          <div className="graduateFields">
            {/* Company Name */}
            <div className="formGroup">
              <label>Company Name</label>
              <input
                type="text"
                name="companyName"
                placeholder="Enter your company name"
                required
              />
            </div>

            {/* Company Email */}
            <div className="formGroup">
              <label>Company Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your company email"
                required
              />
            </div>

            {/* Phone Number */}
            <div className="formGroup">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter company phone number"
                required
              />
            </div>

            {/* Company Logo */}
            <div className="formGroup">
              <label>Company Logo (Optional)</label>
              <input
                type="file"
                name="companyLogo"
                accept="image/png, image/jpeg"
              />
              <small>JPG or PNG format. Maximum size: 2 MB.</small>
            </div>

            {/* Industry */}
            <div className="formGroup">
              <label>Industry</label>
              <select name="industry" defaultValue="" required>
                <option value="" disabled>
                  Select your industry
                </option>
                <option value="Technology">Technology & IT</option>
                <option value="Education">Education</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Finance">Finance & Banking</option>
                <option value="Engineering">Engineering & Construction</option>
                <option value="Marketing">Marketing & Advertising</option>
                <option value="Design">Design & Creative</option>
                <option value="Retail">Retail & E-commerce</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Hospitality">Hospitality & Tourism</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Company Size */}
            <div className="formGroup">
              <label>Company Size</label>
              <select name="companySize" defaultValue="" required>
                <option value="" disabled>
                  Select company size
                </option>
                <option value="1-10">1–10 employees</option>
                <option value="11-50">11–50 employees</option>
                <option value="51-200">51–200 employees</option>
                <option value="201-500">201–500 employees</option>
                <option value="501-1000">501–1000 employees</option>
                <option value="1000+">More than 1000 employees</option>
              </select>
            </div>

            {/* Location */}
            <div className="formGroup">
              <label>Company Location</label>
              <input
                type="text"
                name="location"
                placeholder="e.g. Beirut, Lebanon"
                required
              />
            </div>

            {/* Website */}
            <div className="formGroup">
              <label>Company Website (Optional)</label>
              <input
                type="url"
                name="website"
                placeholder="https://www.example.com"
              />
            </div>
          </div>
          {/* Company Profile Section */}
          <h3>Company Profile</h3>

          <div className="graduateFields">
            <div className="formGroup fullWidth">
              <label>About the Company</label>
              <textarea
                name="about"
                placeholder="Tell job seekers about your company, its mission, services, and work environment..."
                rows="4"
                maxLength="1000"
                required
              />
              <small>Maximum 1000 characters.</small>
            </div>

            <div className="formGroup">
              <label>LinkedIn Company Page (Optional)</label>
              <input
                type="url"
                name="linkedin"
                placeholder="https://linkedin.com/company/..."
              />
            </div>
          </div>

          <h3>Account Information</h3>

          <div className="graduateFields">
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

          {error && <p className="formError">{error}</p>}

          {success && <p className="formSuccess">{success}</p>}

          <button type="submit">Create Company Account</button>

          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default JoinCompany;

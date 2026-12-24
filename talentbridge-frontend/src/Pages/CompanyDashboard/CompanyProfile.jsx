
import { useState } from "react";

const initialCompany = {
  name: "TalentBridge Company",
  email: "company@example.com",
  phone: "+961 81 123 456",
  industry: "Technology",
  size: "11-50 Employees",
  location: "Beirut, Lebanon",
  website: "https://www.example.com",
  linkedin: "",
  about:
    "We are a company looking for talented professionals to join our team.",
};

function CompanyProfile() {
  const [company, setCompany] = useState(initialCompany);
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCompany((prevCompany) => ({
      ...prevCompany,
      [name]: value,
    }));

    setSuccessMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMessage("Company profile updated successfully!");
  };

  const handleReset = () => {
    setCompany(initialCompany);
    setSuccessMessage("");
  };

  return (
    <div className="companyProfilePage">
      <div className="companyProfileCard">
        <div className="companyProfileCardHeader">
          <div>
            <h2>Company Information</h2>
            <p>
              Update your company's details and contact information.
            </p>
          </div>
        </div>

        <form className="companyProfileForm" onSubmit={handleSubmit}>
          <div className="companyProfileFields">
            <div className="formGroup">
              <label>Company Name</label>
              <input
                type="text"
                name="name"
                value={company.name}
                onChange={handleChange}
              />
            </div>

            <div className="formGroup">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={company.email}
                onChange={handleChange}
              />
            </div>

            <div className="formGroup">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={company.phone}
                onChange={handleChange}
              />
            </div>

            <div className="formGroup">
              <label>Industry</label>
              <input
                type="text"
                name="industry"
                value={company.industry}
                onChange={handleChange}
              />
            </div>

            <div className="formGroup">
              <label>Company Size</label>
              <select
                name="size"
                value={company.size}
                onChange={handleChange}
              >
                <option value="1-10 Employees">1-10 Employees</option>
                <option value="11-50 Employees">11-50 Employees</option>
                <option value="51-200 Employees">51-200 Employees</option>
                <option value="201-500 Employees">201-500 Employees</option>
                <option value="500+ Employees">500+ Employees</option>
              </select>
            </div>

            <div className="formGroup">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={company.location}
                onChange={handleChange}
              />
            </div>

            <div className="formGroup">
              <label>Company Website</label>
              <input
                type="url"
                name="website"
                value={company.website}
                onChange={handleChange}
                placeholder="https://example.com"
              />
            </div>

            <div className="formGroup">
              <label>LinkedIn Profile</label>
              <input
                type="url"
                name="linkedin"
                value={company.linkedin}
                onChange={handleChange}
                placeholder="https://linkedin.com/company/..."
              />
            </div>

            <div className="formGroup fullWidth">
              <label>About the Company</label>
              <textarea
                name="about"
                value={company.about}
                onChange={handleChange}
                rows="5"
                placeholder="Tell candidates about your company..."
              />
            </div>
          </div>

          {successMessage && (
            <p className="profileSuccessMessage">
              {successMessage}
            </p>
          )}

          <div className="companyProfileActions">
            <button
              type="button"
              className="cancelProfileBtn"
              onClick={handleReset}
            >
              Reset
            </button>

            <button type="submit" className="saveProfileBtn">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CompanyProfile;

import { useEffect, useState } from "react";

const defaultSettings = {
  name: "Administrator",
  email: "admin@talentbridge.com",
  phone: "",
  notifications: {
    newCompany: true,
    newJob: true,
    newApplication: false,
    meetingRequest: true,
  },
};

function AdminSettings() {
  const [settings, setSettings] = useState(() => {
    const savedSettings = localStorage.getItem("adminSettings");

    if (savedSettings) {
      try {
        return {
          ...defaultSettings,
          ...JSON.parse(savedSettings),
          notifications: {
            ...defaultSettings.notifications,
            ...JSON.parse(savedSettings).notifications,
          },
        };
      } catch {
        return defaultSettings;
      }
    }

    return defaultSettings;
  });

  const [profileImage, setProfileImage] = useState(
    () => localStorage.getItem("adminProfileImage") || "",
  );

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  useEffect(() => {
    localStorage.setItem("adminSettings", JSON.stringify(settings));
  }, [settings]);

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setSettings((previousSettings) => ({
      ...previousSettings,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showMessage("Please select a valid image file.", "error");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showMessage("The image must be smaller than 2 MB.", "error");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      const image = reader.result;

      try {
        localStorage.setItem("adminProfileImage", image);
        setProfileImage(image);
        window.dispatchEvent(new Event("adminProfileUpdated"));
        showMessage("Profile picture updated successfully.");
      } catch {
        showMessage(
          "Unable to save this image. Please choose a smaller image.",
          "error",
        );
      }
    };

    reader.readAsDataURL(file);
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();

    if (!settings.name.trim() || !settings.email.trim()) {
      showMessage("Name and email are required.", "error");
      return;
    }

    localStorage.setItem("adminSettings", JSON.stringify(settings));

    window.dispatchEvent(new Event("adminProfileUpdated"));

    showMessage("Your account settings have been saved.");
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      showMessage("Please complete all password fields.", "error");
      return;
    }

    if (newPassword.length < 8) {
      showMessage(
        "Your new password must contain at least 8 characters.",
        "error",
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      showMessage("The new passwords do not match.", "error");
      return;
    }

    // Frontend demonstration only.
    // Real password verification and updating must happen on the backend.
    const demoPassword = "admin123";

    if (currentPassword !== demoPassword) {
      showMessage("The current password is incorrect.", "error");
      return;
    }

    showMessage(
      "Password validation successful. Connect the backend to update your real password.",
    );

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleReset = () => {
    if (
      window.confirm("Are you sure you want to reset your account settings?")
    ) {
      setSettings(defaultSettings);

      localStorage.setItem("adminSettings", JSON.stringify(defaultSettings));

      window.dispatchEvent(new Event("adminProfileUpdated"));

      showMessage("Account settings have been reset.");
    }
  };

  return (
    <div className="adminSettings">
      {message && (
        <div className={`adminSettingsMessage ${messageType}`}>
          <span>{message}</span>
          <button onClick={() => setMessage("")}>×</button>
        </div>
      )}

      {/* Profile Information */}
      <section className="adminSettingsCard">
        <div className="adminSettingsCardHeader">
          <div>
            <h2>Profile Information</h2>
            <p>Manage your administrator account details.</p>
          </div>
        </div>

        <div className="adminSettingsProfile">
          <div className="adminSettingsAvatar">
            {profileImage ? (
              <img src={profileImage} alt="Administrator profile" />
            ) : (
              <span>{settings.name.charAt(0).toUpperCase() || "A"}</span>
            )}
          </div>

          <div className="adminSettingsPhotoActions">
            <strong>Profile Picture</strong>
            <p>Choose an image smaller than 2 MB.</p>

            <label className="adminUploadButton">
              Upload Photo
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                hidden
              />
            </label>

            {profileImage && (
              <button
                className="adminRemovePhoto"
                onClick={() => {
                  localStorage.removeItem("adminProfileImage");
                  setProfileImage("");
                  window.dispatchEvent(new Event("adminProfileUpdated"));
                  showMessage("Profile picture removed.");
                }}
              >
                Remove Photo
              </button>
            )}
          </div>
        </div>

        <form onSubmit={handleSaveSettings}>
          <div className="adminSettingsFormGrid">
            <div className="adminSettingsField">
              <label htmlFor="adminName">Full Name</label>
              <input
                id="adminName"
                type="text"
                name="name"
                value={settings.name}
                onChange={handleInputChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="adminSettingsField">
              <label htmlFor="adminEmail">Email Address</label>
              <input
                id="adminEmail"
                type="email"
                name="email"
                value={settings.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="adminSettingsField">
              <label htmlFor="adminPhone">Phone Number</label>
              <input
                id="adminPhone"
                type="tel"
                name="phone"
                value={settings.phone}
                onChange={handleInputChange}
                placeholder="Enter your phone number"
              />
            </div>
          </div>

          <div className="adminSettingsActions">
            <button
              type="button"
              className="adminResetButton"
              onClick={handleReset}
            >
              Reset
            </button>

            <button type="submit" className="adminSaveButton">
              Save Changes
            </button>
          </div>
        </form>
      </section>

      {/* Password */}
      <section className="adminSettingsCard">
        <div className="adminSettingsCardHeader">
          <div>
            <h2>Change Password</h2>
            <p>Keep your administrator account secure.</p>
          </div>
        </div>

        <form onSubmit={handlePasswordChange}>
          <div className="adminSettingsFormGrid">
            <div className="adminSettingsField adminPasswordField">
              <label htmlFor="currentPassword">Current Password</label>
              <input
                id="currentPassword"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
              />
            </div>

            <div className="adminSettingsField">
              <label htmlFor="newPassword">New Password</label>
              <input
                id="newPassword"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="At least 8 characters"
              />
            </div>

            <div className="adminSettingsField">
              <label htmlFor="confirmPassword">Confirm New Password</label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your new password"
              />
            </div>
          </div>

          <div className="adminSettingsActions">
            <button type="submit" className="adminSaveButton">
              Update Password
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default AdminSettings;

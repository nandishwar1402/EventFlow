
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  UserRound,
  Bell,
  Palette,
  ShieldCheck,
  LockKeyhole,
  Mail,
  Camera,
  Save,
  Check,
  Moon,
  Sun,
  Monitor,
  Eye,
  Globe,
  Smartphone,
  ChevronRight,
  Sparkles,
  LogOut,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import api from "../services/api";

const initialSettings = {
  name: "",
  email: "",
  bio: "Event enthusiast exploring new experiences and creative communities.",
  location: "Hyderabad, India",
  emailNotifications: true,
  eventReminders: true,
  communityUpdates: false,
  marketingEmails: false,
  theme: "dark",
  profileVisibility: "public",
};

function SettingRow({
  icon: Icon,
  title,
  description,
  checked,
  onChange,
}) {
  return (
    <div className="setting-row">
      <div className="setting-row-icon">
        <Icon size={19} />
      </div>

      <div className="setting-row-content">
        <h4>{title}</h4>
        <p>{description}</p>
      </div>

      <button
        type="button"
        className={`setting-toggle ${checked ? "active" : ""}`}
        onClick={() => onChange(!checked)}
        aria-label={`Toggle ${title}`}
        aria-pressed={checked}
      >
        <span />
      </button>
    </div>
  );
}

export default function Settings() {
  const navigate = useNavigate();

  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("eventflow-settings");

      return saved
        ? { ...initialSettings, ...JSON.parse(saved) }
        : initialSettings;
    } catch {
      return initialSettings;
    }
  });

  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const [changingPassword, setChangingPassword] = useState(false);

  const isLoggedIn = Boolean(
    localStorage.getItem("eventflow-token")
  );

  // Load profile from MongoDB
  useEffect(() => {
    let mounted = true;

    const loadProfile = async () => {
      if (!localStorage.getItem("eventflow-token")) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.getProfile();
        const user = response.user || response.data || response;

        if (mounted && user) {
          setSettings((previous) => ({
            ...previous,
            name: user.name || previous.name,
            email: user.email || previous.email,
          }));

          localStorage.setItem(
            "eventflow-user",
            JSON.stringify(user)
          );
        }
      } catch (error) {
        if (mounted) {
          setMessage(`Profile loading failed: ${error.message}`);
          setMessageType("error");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      mounted = false;
    };
  }, []);

  // Update individual settings
  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setSaved(false);
    setMessage("");
  };

  // Save profile and preferences
  const handleSave = async () => {
    if (!settings.name.trim() || !settings.email.trim()) {
      setMessage("Name and email address are required.");
      setMessageType("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email.trim())) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      if (isLoggedIn) {
        const response = await api.updateProfile({
          name: settings.name.trim(),
          email: settings.email.trim(),
        });

        if (response.user) {
          localStorage.setItem(
            "eventflow-user",
            JSON.stringify(response.user)
          );
        }
      }

      const updatedSettings = {
        ...settings,
        name: settings.name.trim(),
        email: settings.email.trim(),
      };

      setSettings(updatedSettings);

      localStorage.setItem(
        "eventflow-settings",
        JSON.stringify(updatedSettings)
      );

      setSaved(true);
      setMessage(
        isLoggedIn
          ? "Profile and preferences saved successfully."
          : "Preferences saved locally. Log in to save your profile to MongoDB."
      );
      setMessageType("success");
    } catch (error) {
      setMessage(`Save failed: ${error.message}`);
      setMessageType("error");
      setSaved(false);
    } finally {
      setSaving(false);
    }
  };

  // Change password
  const handlePasswordChange = async () => {
    setMessage("");

    if (
      !passwordData.currentPassword ||
      !passwordData.newPassword
    ) {
      setMessage("Please enter both password fields.");
      setMessageType("error");
      return;
    }

    if (passwordData.newPassword.length < 8) {
      setMessage("New password must contain at least 8 characters.");
      setMessageType("error");
      return;
    }

    setChangingPassword(true);

    try {
      await api.changePassword(passwordData);

      setPasswordData({
        currentPassword: "",
        newPassword: "",
      });

      setMessage("Password changed successfully.");
      setMessageType("success");
    } catch (error) {
      setMessage(`Password change failed: ${error.message}`);
      setMessageType("error");
    } finally {
      setChangingPassword(false);
    }
  };

  // Logout
  const handleLogout = () => {
    const confirmed = window.confirm(
      "Are you sure you want to log out?"
    );

    if (!confirmed) return;

    api.logout();
    navigate("/login", { replace: true });
  };

  const avatarLetter = settings.name
    ? settings.name.charAt(0).toUpperCase()
    : "U";

  return (
    <motion.div
      className="settings-page"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      {/* Heading */}
      <div className="settings-heading">
        <div>
          <div className="settings-eyebrow">
            <Sparkles size={14} />
            PERSONAL WORKSPACE
          </div>

          <h1>
            Settings<span>.</span>
          </h1>

          <p>
            Manage your profile, preferences and account security.
          </p>
        </div>

        <button
          type="button"
          className="settings-save-button"
          onClick={handleSave}
          disabled={saving || loading}
        >
          {saved ? <Check size={17} /> : <Save size={17} />}
          {saving
            ? "Saving..."
            : saved
              ? "Changes saved"
              : "Save changes"}
        </button>
      </div>

      {/* Status message */}
      {message && (
        <div
          className="settings-message"
          role="status"
          style={{
            color:
              messageType === "error"
                ? "#e58b8b"
                : "#a2aa91",
          }}
        >
          {message}
        </div>
      )}

      {loading ? (
        <p>Loading your account settings...</p>
      ) : (
        <div className="settings-layout">
          {/* Profile card */}
          <aside className="settings-profile-card">
            <div className="settings-avatar">
              {avatarLetter}

              <button
                type="button"
                aria-label="Profile picture feature coming soon"
                title="Profile picture feature coming soon"
              >
                <Camera size={14} />
              </button>
            </div>

            <h3>{settings.name || "Your name"}</h3>
            <p>{settings.email || "Your email address"}</p>

            <div className="settings-profile-badge">
              <Sparkles size={13} />
              EventFlow Member
            </div>

            <div className="settings-profile-divider" />

            <div className="settings-profile-detail">
              <Globe size={15} />
              {settings.location || "Add your location"}
            </div>

            <div className="settings-profile-detail">
              <ShieldCheck size={15} />
              Account settings
            </div>

            <div className="settings-profile-note">
              Your profile helps other members discover and connect
              with you.
            </div>

            {isLoggedIn && (
              <button
                type="button"
                className="settings-logout-button"
                onClick={handleLogout}
              >
                <LogOut size={16} />
                Log out
              </button>
            )}
          </aside>

          <div className="settings-main">
            {/* Personal Information */}
            <section className="settings-section">
              <div className="settings-section-heading">
                <div className="settings-section-icon">
                  <UserRound size={19} />
                </div>

                <div>
                  <h2>Personal information</h2>
                  <p>
                    Update the details associated with your profile.
                  </p>
                </div>
              </div>

              <div className="settings-form-grid">
                <label className="settings-field">
                  <span>Full name</span>

                  <input
                    value={settings.name}
                    onChange={(e) =>
                      updateSetting("name", e.target.value)
                    }
                    placeholder="Enter your name"
                  />
                </label>

                <label className="settings-field">
                  <span>Email address</span>

                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) =>
                      updateSetting("email", e.target.value)
                    }
                    placeholder="Enter your email"
                  />
                </label>

                <label className="settings-field">
                  <span>Location</span>

                  <input
                    value={settings.location}
                    onChange={(e) =>
                      updateSetting("location", e.target.value)
                    }
                    placeholder="City, Country"
                  />
                </label>

                <label className="settings-field settings-full-width">
                  <span>About you</span>

                  <textarea
                    rows="3"
                    value={settings.bio}
                    onChange={(e) =>
                      updateSetting("bio", e.target.value)
                    }
                    placeholder="Tell the community about yourself"
                  />
                </label>
              </div>
            </section>

            {/* Notifications */}
            <section className="settings-section">
              <div className="settings-section-heading">
                <div className="settings-section-icon">
                  <Bell size={19} />
                </div>

                <div>
                  <h2>Notifications</h2>
                  <p>
                    Choose what updates you want to receive.
                  </p>
                </div>
              </div>

              <div className="settings-options">
                <SettingRow
                  icon={Mail}
                  title="Email notifications"
                  description="Receive important account updates by email."
                  checked={settings.emailNotifications}
                  onChange={(value) =>
                    updateSetting("emailNotifications", value)
                  }
                />

                <SettingRow
                  icon={Bell}
                  title="Event reminders"
                  description="Get reminders about your upcoming events."
                  checked={settings.eventReminders}
                  onChange={(value) =>
                    updateSetting("eventReminders", value)
                  }
                />

                <SettingRow
                  icon={UserRound}
                  title="Community updates"
                  description="Stay informed about discussions and replies."
                  checked={settings.communityUpdates}
                  onChange={(value) =>
                    updateSetting("communityUpdates", value)
                  }
                />

                <SettingRow
                  icon={Sparkles}
                  title="Product announcements"
                  description="Hear about new EventFlow features."
                  checked={settings.marketingEmails}
                  onChange={(value) =>
                    updateSetting("marketingEmails", value)
                  }
                />
              </div>
            </section>

            {/* Appearance */}
            <section className="settings-section">
              <div className="settings-section-heading">
                <div className="settings-section-icon">
                  <Palette size={19} />
                </div>

                <div>
                  <h2>Appearance</h2>
                  <p>
                    Choose how EventFlow looks on your device.
                  </p>
                </div>
              </div>

              <div className="settings-theme-options">
                {[
                  { id: "dark", label: "Dark", icon: Moon },
                  { id: "light", label: "Light", icon: Sun },
                  { id: "system", label: "System", icon: Monitor },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      type="button"
                      key={item.id}
                      className={`settings-theme-card ${
                        settings.theme === item.id
                          ? "selected"
                          : ""
                      }`}
                      onClick={() =>
                        updateSetting("theme", item.id)
                      }
                    >
                      <Icon size={21} />
                      <span>{item.label}</span>

                      {settings.theme === item.id && (
                        <Check size={15} />
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Privacy and Security */}
            <section className="settings-section">
              <div className="settings-section-heading">
                <div className="settings-section-icon">
                  <ShieldCheck size={19} />
                </div>

                <div>
                  <h2>Privacy & security</h2>
                  <p>
                    Control your profile preferences and account security.
                  </p>
                </div>
              </div>

              <label className="settings-field">
                <span>Profile visibility</span>

                <select
                  value={settings.profileVisibility}
                  onChange={(e) =>
                    updateSetting(
                      "profileVisibility",
                      e.target.value
                    )
                  }
                >
                  <option value="public">
                    Public — Everyone can view
                  </option>

                  <option value="members">
                    Members — EventFlow members only
                  </option>

                  <option value="private">
                    Private — Only you
                  </option>
                </select>
              </label>

              <div className="settings-security-card">
                <div className="settings-security-icon">
                  <LockKeyhole size={19} />
                </div>

                <div>
                  <h4>Password & account security</h4>
                  <p>Change your account password securely.</p>
                </div>

                <ChevronRight size={18} />
              </div>

              {isLoggedIn ? (
                <div className="settings-password-form">
                  <label className="settings-field">
                    <span>Current password</span>

                    <input
                      type="password"
                      autoComplete="current-password"
                      value={passwordData.currentPassword}
                      onChange={(e) =>
                        setPasswordData((previous) => ({
                          ...previous,
                          currentPassword: e.target.value,
                        }))
                      }
                      placeholder="Enter current password"
                    />
                  </label>

                  <label className="settings-field">
                    <span>New password</span>

                    <input
                      type="password"
                      autoComplete="new-password"
                      value={passwordData.newPassword}
                      onChange={(e) =>
                        setPasswordData((previous) => ({
                          ...previous,
                          newPassword: e.target.value,
                        }))
                      }
                      placeholder="Enter new password (8+ characters)"
                    />
                  </label>

                  <button
                    type="button"
                    className="settings-save-button"
                    onClick={handlePasswordChange}
                    disabled={changingPassword}
                  >
                    <LockKeyhole size={16} />

                    {changingPassword
                      ? "Updating..."
                      : "Change password"}
                  </button>
                </div>
              ) : (
                <p>Please log in to manage your password.</p>
              )}

              <div className="settings-security-card">
                <div className="settings-security-icon">
                  <Eye size={19} />
                </div>

                <div>
                  <h4>Connected devices</h4>
                  <p>
                    Device management is not currently available.
                  </p>
                </div>

                <Smartphone size={18} />
              </div>
            </section>

            {/* Bottom save section */}
            <div className="settings-bottom">
              <p>
                <ShieldCheck size={15} />
                Account details sync with the backend. Other preferences
                are stored locally.
              </p>

              <button
                type="button"
                className="settings-save-button"
                onClick={handleSave}
                disabled={saving || loading}
              >
                {saved ? <Check size={17} /> : <Save size={17} />}

                {saving
                  ? "Saving..."
                  : saved
                    ? "Changes saved"
                    : "Save all changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

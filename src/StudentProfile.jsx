import { useEffect, useState } from "react";

const AVATARS = ["🎮", "👨‍💻", "🧑‍🎓", "🚀", "⭐", "🎯"];

export default function StudentProfile({ student, onProfileUpdate }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(student?.name || "");
  const [avatar, setAvatar] = useState(student?.avatar || "🎮");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setName(student?.name || "");
    setAvatar(student?.avatar || "🎮");
  }, [student]);

  async function saveProfile(event) {
    event.preventDefault();
    setMessage("");

    if (!name.trim()) {
      setMessage("Please enter your name.");
      return;
    }

    setSaving(true);
    try {
      await onProfileUpdate?.({
        ...student,
        name: name.trim(),
        avatar
      });
      setMessage("Profile updated successfully!");
      setEditing(false);
    } catch (error) {
      setMessage(error?.message || "Could not update your profile. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="dashboard-panel student-profile-editor">
      <div className="dashboard-heading">
        <div>
          <span>PERSONAL INFORMATION</span>
          <h2>My Student Profile</h2>
        </div>
        <button
          type="button"
          className="secondary-button"
          onClick={() => {
            setMessage("");
            setEditing(value => !value);
          }}
        >
          {editing ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      <div className="student-profile-details">
        <div className="student-profile-avatar">{student?.avatar || "🎮"}</div>
        <div>
          <h3>{student?.name || "Student"}</h3>
          <p>{student?.email || "Student account"}</p>
          <span className="demo-status">{student?.level || "Beginner"} Learner</span>
        </div>
      </div>

      {message && <p className="profile-message" role="status">{message}</p>}

      {editing && (
        <form className="profile-edit-form" onSubmit={saveProfile}>
          <label htmlFor="profile-name">Display name</label>
          <input
            id="profile-name"
            value={name}
            maxLength={40}
            onChange={event => setName(event.target.value)}
            placeholder="Enter your name"
            required
          />

          <label>Choose your avatar</label>
          <div className="profile-avatar-options">
            {AVATARS.map(item => (
              <button
                type="button"
                key={item}
                className={avatar === item ? "selected" : ""}
                aria-pressed={avatar === item}
                onClick={() => setAvatar(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <button className="primary-button" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </form>
      )}
    </section>
  );
}

import { useState } from "react";

function Settings() {

  const [formData, setFormData] = useState({
    name: localStorage.getItem("adminName") || "Admin",
    email:
      localStorage.getItem("adminEmail") ||
      "admin@ems.com",
    notifications:
      localStorage.getItem("notifications") !== "false"
  });

  const [message, setMessage] = useState("");


  const handleChange = (e) => {

    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]:
        type === "checkbox"
          ? checked
          : value
    });

  };


  const handleSave = (e) => {

    e.preventDefault();

    localStorage.setItem(
      "adminName",
      formData.name
    );

    localStorage.setItem(
      "adminEmail",
      formData.email
    );

    localStorage.setItem(
      "notifications",
      formData.notifications
    );

    setMessage(
      "Settings saved successfully!"
    );

    setTimeout(() => {
      setMessage("");
    }, 3000);

  };


  return (

    <div className="employee-page">

      {/* HEADER */}

      <div className="employee-header">

        <div>

          <h2>
            Settings
          </h2>

          <p>
            Manage your EMS settings
          </p>

        </div>

      </div>


      {/* SETTINGS CARD */}

      <div className="settings-container">

        <form
          className="settings-card"
          onSubmit={handleSave}
        >

          <h3>
            Admin Profile
          </h3>


          {/* NAME */}

          <div className="form-group">

            <label>
              Admin Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter admin name"
              required
            />

          </div>


          {/* EMAIL */}

          <div className="form-group">

            <label>
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />

          </div>


          {/* NOTIFICATIONS */}

          <div className="settings-option">

            <div>

              <strong>
                Notifications
              </strong>

              <p>
                Enable leave notifications
              </p>

            </div>


            <label className="switch">

              <input
                type="checkbox"
                name="notifications"
                checked={
                  formData.notifications
                }
                onChange={handleChange}
              />

              <span className="slider"></span>

            </label>

          </div>


          {/* MESSAGE */}

          {message && (

            <div className="settings-message">
              {message}
            </div>

          )}


          {/* SAVE */}

          <div className="form-buttons">

            <button
              type="submit"
              className="save-btn"
            >
              Save Settings
            </button>

          </div>

        </form>

      </div>

    </div>

  );
}

export default Settings;
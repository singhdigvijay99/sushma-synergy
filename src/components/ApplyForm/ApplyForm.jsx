import React, { useState } from "react";
import "./ApplyForm.css";

const ApplyForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    resume: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") {
      setFormData({ ...formData, resume: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    try {
      const res = await fetch("http://localhost:5000/api/apply", {
        method: "POST",
        body: data
      });

      if (res.ok) {
        alert("Application submitted successfully!");
        onClose();
      }
    } catch (err) {
      console.error(err);
      alert("Error submitting form");
    }
  };

  return (
    <div className="form-overlay">
      <div className="form-box glass">
        <h2>Apply Now</h2>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Full Name" onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
          <input name="phone" placeholder="Phone Number" onChange={handleChange} required />
          <input name="role" placeholder="Applying For Role" onChange={handleChange} required />

          <input name="resume" type="file" onChange={handleChange} required />

          <button type="submit" className="primary-btn">Submit</button>
        </form>

        <button className="close-btn" onClick={onClose}>X</button>
      </div>
    </div>
  );
};

export default ApplyForm;
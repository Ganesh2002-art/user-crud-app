import { useState, useEffect } from "react";
import { userFormConfig } from "../config/userFormConfig";

const UserForm = ({ onSubmit, selectedUser }) => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (selectedUser) setFormData(selectedUser);
  }, [selectedUser]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};

    userFormConfig.forEach((field) => {
      const value = formData[field.name];
      if (field.required && !value) {
        newErrors[field.name] = `${field.label} is required`;
      }
      if (field.pattern && value && !field.pattern.test(value)) {
        newErrors[field.name] = field.errorMessage;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
    setFormData({});
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{selectedUser ? "Edit User" : "Add User"}</h2>

      {userFormConfig.map((field) => (
        <div key={field.name}>
          <label>{field.label}</label>
          <input
            type={field.type}
            name={field.name}
            value={formData[field.name] || ""}
            onChange={handleChange}
          />
          {errors[field.name] && <span>{errors[field.name]}</span>}
        </div>
      ))}

      <button type="submit" disabled={Object.keys(errors).length > 0}>
  Save
</button>

    </form>
  );
};

export default UserForm;

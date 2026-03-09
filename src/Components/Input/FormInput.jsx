import React from "react";

/* 🔥 Move this OUTSIDE */
const FormInput = ({
  label,
  name,
  type = "text",
  placeholder,
  value,
  error,
  onChange,
  disabled = false,
  colClass = "col-lg-4",
}) => (
  <div className={`${colClass} mb-3`}>
    <label className="form-label-custom">
      {label} <span className="required">*</span>
    </label>

    <input
      type={type}
      name={name}
      placeholder={placeholder}
      disabled={disabled}
      className={`form-control-custom ${error ? "input-error" : ""}`}
      value={value || ""}
      onChange={onChange}
    />

    {error && <small className="error-text">{error}</small>}
  </div>
);
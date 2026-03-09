import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { uploadEmployeeDocuments } from "../../../api/employeeDocument";
import toast from "react-hot-toast";

const EmployeeDocuments = () => {
  const { id: paramId } = useParams();

  const [employeeId, setEmployeeId] = useState(paramId || "");
  const [errors, setErrors] = useState({});

  const [documents, setDocuments] = useState({
    offerLetter: null,
    form16: null,
    relievingLetter: null,
    hikeLetter: null,
     payslip:null
  });

const handleFileChange = (e) => {
  const { name, files } = e.target;
  const file = files[0];

  if (file && file.type !== "application/pdf") {
    alert("Only PDF files are allowed ❌");
    return;
  }

  setDocuments({
    ...documents,
    [name]: file,
  });
};

  // Basic validation
  const validate = () => {
    const newErrors = {};

    if (!employeeId.trim()) {
      newErrors.employeeId = "Employee ID is required";
    }

    if (
      !documents.offerLetter &&
      !documents.form16 &&
      !documents.relievingLetter &&
      !documents.hikeLetter &&
           !documents.payslip
    ) {
      newErrors.documents = "At least one document must be uploaded";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const formData = new FormData();

      if (documents.offerLetter)
        formData.append("offerLetter", documents.offerLetter);

      if (documents.form16)
        formData.append("form16", documents.form16);

      if (documents.relievingLetter)
        formData.append("relievingLetter", documents.relievingLetter);

      if (documents.hikeLetter)
        formData.append("hikeLetter", documents.hikeLetter);

        if (documents.payslip)
        formData.append("payslip",documents.payslip);

      const res = await uploadEmployeeDocuments(employeeId, formData);

      toast.success("Documents Uploaded Successfully ✅", {
  style: {
    borderRadius: "10px",
    background: "#333",
    color: "#fff",
  },
});

      setDocuments({
        offerLetter: null,
        form16: null,
        relievingLetter: null,
        hikeLetter: null,
        payslip : null
      });

    } catch (error) {
      console.log("UPLOAD ERROR:", error.response?.data);
      alert("Upload Failed ❌");
    }
  };

  return (
    <div className="upload-container">
      <h2>Upload Employee Documents</h2>

      <form onSubmit={handleSubmit} className="upload-form">

        {/* Employee ID Input */}
        <div className="upload-group">
          <label>Employee ID</label>
          <input
            type="text"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            placeholder="Enter Employee ID"
          />
          {errors.employeeId && (
            <p style={{ color: "red" }}>{errors.employeeId}</p>
          )}
        </div>

        {/* Offer Letter */}
        <div className="upload-group">
          <label>Offer Letter</label>
          <input type="file" name="offerLetter"  accept="application/pdf" onChange={handleFileChange} />
        </div>

        {/* Form 16 */}
        <div className="upload-group">
          <label>Form 16</label>
          <input type="file" name="form16"  accept="application/pdf" onChange={handleFileChange} />
        </div>

        {/* Relieving Letter */}
        <div className="upload-group">
          <label>Relieving Letter</label>
          <input type="file" name="relievingLetter"  accept="application/pdf" onChange={handleFileChange} />
        </div>

        {/* Hike Letter */}
        <div className="upload-group">
          <label>Hike Letter</label>
          <input type="file" name="hikeLetter"  accept="application/pdf" onChange={handleFileChange} />
        </div>

            <div className="upload-group">
          <label>Pay Slip</label>
          <input type="file" name="payslip" accept="application/pdf" onChange={handleFileChange}/>
        </div>

        {errors.documents && (
          <p style={{ color: "red" }}>{errors.documents}</p>
        )}

        <button type="submit" className="upload-btn">
          Upload Documents
        </button>
      </form>
    </div>
  );
};

export default EmployeeDocuments;

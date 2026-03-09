import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { logo } from "../../../assets/img";

import { registerUser, getEmployeeById, updateEmployee } from "../../../api/register";

import EmpPersonalDetails from "../../../Components/EmployeeAdd/EmpPersonalDetails";
import EmpQualificationDetails from "../../../Components/EmployeeAdd/EmpQualificationDetails";
import EmpExperienceDetails from "../../../Components/EmployeeAdd/EmpExperienceDetails";

const AddEmployee = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("personal");
  const [loading, setLoading] = useState(false);

  const [personalData, setPersonalData] = useState({});
  const [qualificationData, setQualificationData] = useState({});
  const [experienceData, setExperienceData] = useState([
    {
      overallexperience: "",
      previousorgjoining: "",
      previousorgemployement: "",
      previouscompanyname: "",
      previousdesignation: "",
    },
  ]);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return dateString.split("T")[0];
  };

  const handleStepChange = (step) => {
    setActiveSection(step);
  };

  const handleFinalSubmit = async () => {
    try {
      setLoading(true);

      const finalData = {
        ...personalData,
        ...qualificationData,
        experience: experienceData,
      };

      console.log("FINAL DATA:", finalData);

      if (isEditMode) {
        const res = await updateEmployee(id, finalData);
        console.log("UPDATE RESPONSE:", res.data);
        toast.success("Employee Updated Successfully ✅");
      } else {
        await registerUser(finalData);
        toast.success("Employee Added Successfully ✅");
      }

      navigate("/employees-list");
    } catch (error) {
      console.log("ERROR:", error.response?.data);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isEditMode) {
      fetchEmployee();
    }
  }, [id]);

  const fetchEmployee = async () => {
    try {
      const res = await getEmployeeById(id);
      const emp = res.data.employee;

      setPersonalData({
        ...emp,
        dob: formatDate(emp.dob),
        joiningDate: formatDate(emp.joiningDate),
      });

      setQualificationData({
        sslcschool: emp.sslcschool || "",
        sslcyearpass: emp.sslcyearpass || "",
        hscschoolname: emp.hscschoolname || "",
        hscyearpass: emp.hscyearpass || "",
        ugdegree: emp.ugdegree || "",
        ugstream: emp.ugstream || "",
        ugyearpass: emp.ugyearpass || "",
        ugcgpa: emp.ugcgpa || "",
        pgdegree: emp.pgdegree || "",
        pgstream: emp.pgstream || "",
        pgyearpass: emp.pgyearpass || "",
        pgcgpa: emp.pgcgpa || "",
      });

      setExperienceData(
        emp.experience?.length
          ? emp.experience
          : [
              {
                overallexperience: "",
                previousorgjoining: "",
                previousorgemployement: "",
                previouscompanyname: "",
                previousdesignation: "",
              },
            ]
      );
    } catch (error) {
      console.log("FETCH ERROR:", error.response?.data);
      toast.error("Failed to fetch employee");
    }
  };

  return (
    <div className="register-container">
      <div className="d-flex ac-js my-2 register-header">
        <img src={logo} className="logo" alt="logo" />
        <h1 className="employee mt-2">
          {isEditMode ? "Edit Employee Details" : "New Employee Registration"}
        </h1>
      </div>

      <div className="step-buttons">
        <button
          className={`step-btn ${activeSection === "personal" ? "active" : ""}`}
          onClick={() => handleStepChange("personal")}
        >
          Personal Details
        </button>

        <button
          className={`step-btn ${activeSection === "qualification" ? "active" : ""}`}
          onClick={() => handleStepChange("qualification")}
        >
          Qualification Details
        </button>

        <button
          className={`step-btn ${activeSection === "experience" ? "active" : ""}`}
          onClick={() => handleStepChange("experience")}
        >
          Experience Details
        </button>
      </div>

      <div className="form-card">
        {activeSection === "personal" && (
          <EmpPersonalDetails data={personalData} setData={setPersonalData} />
        )}

        {activeSection === "qualification" && (
          <EmpQualificationDetails
            data={qualificationData}
            setData={setQualificationData}
          />
        )}

        {activeSection === "experience" && (
          <EmpExperienceDetails
            data={experienceData}
            setData={setExperienceData}
          />
        )}
      </div>

      <button
        className="register_btn mt-4 mb-4"
        onClick={handleFinalSubmit}
        disabled={loading}
      >
        {loading
          ? "Processing..."
          : isEditMode
          ? "Update Employee"
          : "Register Employee"}
      </button>
    </div>
  );
};

export default AddEmployee;

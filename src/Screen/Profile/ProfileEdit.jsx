import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";

import ProPersonalDetails from "./ProfileDetails/ProPersonalDetails";
import ProQualificationDetails from "./ProfileDetails/ProQualificationDetails";
import ProExperienceDetails from "./ProfileDetails/ProExperienceDetails";

import { getMyProfile, updateEmployee } from "../../api/employee";

const ProfileEdit = () => {
  const location = useLocation();
  const isView = location.pathname.includes("profile-view");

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

  const [errors, setErrors] = useState({
    personal: {},
    qualification: {},
    experience: [],
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getMyProfile();
        const data = res.data.employee;

        setPersonalData(data.personal || {});
        setQualificationData(data.qualification || {});
        setExperienceData(data.experience.length ? data.experience : experienceData);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load profile");
      }
    };
    fetchProfile();
  }, []);

  // --------------------- VALIDATION ---------------------
  const validatePersonal = () => {
    const err = {};
    if (!personalData.username) err.username = "Username is required";
    if (!personalData.salutation) err.salutation = "Salutation is required";
    if (!personalData.firstName) err.firstName = "First Name is required";
    if (!personalData.lastName) err.lastName = "Last Name is required";
    if (!personalData.gender) err.gender = "Gender is required";
    if (!personalData.dob) err.dob = "Date of Birth is required";
    if (!personalData.age) err.age = "Age is required";
    if (!personalData.bloodgroup) err.bloodgroup = "Blood Group is required";
    if (!personalData.martialstatus) err.martialstatus = "Marital Status is required";
    if (!personalData.presentaddress) err.presentaddress = "Present Address is required";
    if (!personalData.permanentaddress) err.permanentaddress = "Permanent Address is required";
    if (!personalData.fathername) err.fathername = "Father Name is required";
    if (!personalData.mothername) err.mothername = "Mother Name is required";
    if (!personalData.mobilenumber) err.mobilenumber = "Mobile Number is required";
    else if (!/^[6-9]\d{9}$/.test(personalData.mobilenumber))
      err.mobilenumber = "Enter valid 10-digit mobile number";

    if (!personalData.aadharnumber) err.aadharnumber = "Aadhar is required";
    else if (!/^\d{12}$/.test(personalData.aadharnumber))
      err.aadharnumber = "Aadhar must be 12 digits";

    if (!personalData.pannumber) err.pannumber = "PAN Number is required";
    else if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(personalData.pannumber))
      err.pannumber = "Invalid PAN Number";

    if (!personalData.uannumber) err.uannumber = "UAN Number is required";

    if (!personalData.personalmailid) err.personalmailid = "Personal Email required";
    else if (!/^\S+@\S+\.\S+$/.test(personalData.personalmailid))
      err.personalmailid = "Invalid email format";

    if (!personalData.officialmailid) err.officialmailid = "Official Email required";
    else if (!/^\S+@\S+\.\S+$/.test(personalData.officialmailid))
      err.officialmailid = "Invalid email format";

    if (!personalData.location) err.location = "Location required";
    if (!personalData.emergency) err.emergency = "Emergency contact required";
    else if (!/^[6-9]\d{9}$/.test(personalData.emergency))
      err.emergency = "Enter valid 10-digit emergency number";

    if (!personalData.reportingmanager) err.reportingmanager = "Reporting manager required";
    if (!personalData.designation) err.designation = "Designation required";
    if (!personalData.role) err.role = "Role required";

    setErrors((prev) => ({ ...prev, personal: err }));
    return Object.keys(err).length === 0;
  };

  const validateQualification = () => {
    const err = {};
    if (!qualificationData.sslcschool) err.sslcschool = "SSLC School required";
    if (!qualificationData.sslcyearpass) err.sslcyearpass = "SSLC Year required";
    if (!qualificationData.hscschoolname) err.hscschoolname = "HSC School required";
    if (!qualificationData.hscyearpass) err.hscyearpass = "HSC Year required";
    if (!qualificationData.ugdegree) err.ugdegree = "UG Degree required";
    if (!qualificationData.ugstream) err.ugstream = "UG Stream required";
    if (!qualificationData.ugyearpass) err.ugyearpass = "UG Year required";
    if (!qualificationData.ugcgpa) err.ugcgpa = "UG CGPA required";
    if (!qualificationData.pgdegree) err.pgdegree = "PG Degree required";
    if (!qualificationData.pgstream) err.pgstream = "PG Stream required";
    if (!qualificationData.pgyearpass) err.pgyearpass = "PG Year required";
    if (!qualificationData.pgcgpa) err.pgcgpa = "PG CGPA required";

    setErrors((prev) => ({ ...prev, qualification: err }));
    return Object.keys(err).length === 0;
  };

  const validateExperience = () => {
    const expErrors = [];

    experienceData.forEach((exp, idx) => {
      const err = {};
      if (!exp.overallexperience) err.overallexperience = "Overall experience required";
      if (!exp.previousorgjoining) err.previousorgjoining = "Joining year required";
      if (!exp.previousorgemployement) err.previousorgemployement = "Employment duration required";
      if (!exp.previouscompanyname) err.previouscompanyname = "Company name required";
      if (!exp.previousdesignation) err.previousdesignation = "Designation required";
      expErrors[idx] = err;
    });

    setErrors((prev) => ({ ...prev, experience: expErrors }));
    return !expErrors.some((e) => Object.keys(e).length > 0);
  };

  // --------------------- STEP CHANGE ---------------------
  const handleStepChange = (step) => {
    if (activeSection === "personal" && !validatePersonal()) return;
    if (activeSection === "qualification" && !validateQualification()) return;
    if (activeSection === "experience" && !validateExperience()) return;

    setActiveSection(step);
  };

  // --------------------- FINAL SUBMIT ---------------------
  const handleFinalSubmit = async () => {
    const isPersonalValid = validatePersonal();
    const isQualificationValid = validateQualification();
    const isExperienceValid = validateExperience();

    if (!isPersonalValid) return setActiveSection("personal");
    if (!isQualificationValid) return setActiveSection("qualification");
    if (!isExperienceValid) return setActiveSection("experience");

    const payload = {
      personal: personalData,
      qualification: qualificationData,
      experience: experienceData,
    };

    try {
      setLoading(true);
      await updateEmployee(personalData._id || "", payload);
      toast.success("Profile updated successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-container">
      <div className="step-buttons mb-3">
        <button className={`step-btn ${activeSection==="personal"?"active":""}`} onClick={()=>handleStepChange("personal")}>Personal Details</button>
        <button className={`step-btn ${activeSection==="qualification"?"active":""}`} onClick={()=>handleStepChange("qualification")}>Qualification Details</button>
        <button className={`step-btn ${activeSection==="experience"?"active":""}`} onClick={()=>handleStepChange("experience")}>Experience Details</button>
      </div>

      <div className="form-card p-3">
        {activeSection==="personal" && <ProPersonalDetails data={personalData} setData={setPersonalData} errors={errors.personal || {}} isView={isView} />}
        {activeSection==="qualification" && <ProQualificationDetails data={qualificationData} setData={setQualificationData} errors={errors.qualification || {}} isView={isView} />}
        {activeSection==="experience" && <ProExperienceDetails data={experienceData} setData={setExperienceData} errors={errors.experience || []} isView={isView} />}
      </div>

      {!isView && (
        <button className="btn btn-primary mt-4" onClick={handleFinalSubmit} disabled={loading}>
          {loading ? "Updating..." : "Update Profile"}
        </button>
      )}
    </div>
  );
};

export default ProfileEdit;

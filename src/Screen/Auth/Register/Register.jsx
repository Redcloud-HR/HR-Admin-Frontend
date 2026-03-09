import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { logo } from "../../../assets/img";
import PersonalDetails from "../../../Components/RegisterDetails/PersonalDetails";
import QualificationDetails from "../../../Components/RegisterDetails/QualificationDetails";
import ExperienceDetails from "../../../Components/RegisterDetails/ExperienceDetails";
import { registerUser, getEmployeeById, getMyProfile } from "../../../api/register";

const Register = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isView = !!id;
  const token = localStorage.getItem("token");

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
  const [errors, setErrors] = useState({ personal: {}, qualification: {}, experience: [] });

  // ====================== FETCH DATA ======================
  useEffect(() => {
    if (id) {
      // Viewing or editing existing employee
      getEmployeeById(id).then((res) => {
        const employee = res.data.employee;
        setPersonalData(employee);
        setQualificationData(employee.qualification || {});
        setExperienceData(employee.experience || []);
      }).catch(err => {
        console.error("Failed to fetch employee by ID:", err);
        toast.error("Failed to fetch employee data");
      });
    } else if (token) {
      // New registration / current logged in employee
      setPersonalData({
        username: "",
        password: "",
        employeeId: "",
        salutation: "",
        firstName: "",
        lastName: "",
        gender: "",
        dob: "",
        age: "",
        bloodgroup: "",
        martialstatus: "",
        presentaddress: "",
        permanentaddress: "",
        fathername: "",
        mothername: "",
        mobilenumber: "",
        aadharnumber: "",
        pannumber: "",
        uannumber: "",
        personalmailid: "",
        officialmailid: "",
        emergency: "",
        location: "",
        reportingmanager: "",
        designation: "",
        role: "",
      });
      setQualificationData({});
      setExperienceData([
        {
          overallexperience: "",
          previousorgjoining: "",
          previousorgemployement: "",
          previouscompanyname: "",
          previousdesignation: "",
        },
      ]);
      setErrors({ personal: {}, qualification: {}, experience: [] });
    }
  }, [id, token]);

  // ====================== VALIDATIONS ======================
  const validatePersonal = () => {
    const err = {};
    const pd = personalData;
    if (!pd.username) err.username = "Username is required";
    if (!pd.password && !isView) err.password = "Password is required"; // password only for new registration
    if (!pd.employeeId) err.employeeId = "Employee ID is required";
    if (!pd.salutation) err.salutation = "Salutation is required";
    if (!pd.firstName) err.firstName = "First Name is required";
    if (!pd.lastName) err.lastName = "Last Name is required";
    if (!pd.gender) err.gender = "Gender is required";
    if (!pd.dob) err.dob = "Date of Birth is required";
    if (!pd.age) err.age = "Age is required";
    if (!pd.bloodgroup) err.bloodgroup = "Blood Group is required";
    if (!pd.martialstatus) err.martialstatus = "Marital Status is required";
    if (!pd.presentaddress) err.presentaddress = "Present Address is required";
    if (!pd.permanentaddress) err.permanentaddress = "Permanent Address is required";
    if (!pd.fathername) err.fathername = "Father Name is required";
    if (!pd.mothername) err.mothername = "Mother Name is required";
    if (!pd.mobilenumber) err.mobilenumber = "Mobile Number is required";
    else if (!/^[6-9]\d{9}$/.test(pd.mobilenumber)) err.mobilenumber = "Enter valid 10-digit mobile number";
    if (!pd.aadharnumber) err.aadharnumber = "Aadhar is required";
    else if (!/^\d{12}$/.test(pd.aadharnumber)) err.aadharnumber = "Aadhar must be 12 digits";
    if (!pd.pannumber) err.pannumber = "PAN Number is required";
    else if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pd.pannumber)) err.pannumber = "Invalid PAN Number";
    if (!pd.uannumber) err.uannumber = "UAN Number is required";
    if (!pd.personalmailid) err.personalmailid = "Personal Email required";
    else if (!/^\S+@\S+\.\S+$/.test(pd.personalmailid)) err.personalmailid = "Invalid email format";
    if (!pd.officialmailid) err.officialmailid = "Official Email required";
    else if (!/^\S+@\S+\.\S+$/.test(pd.officialmailid)) err.officialmailid = "Invalid email format";
    if (!pd.location) err.location = "Location required";
    if (!pd.emergency) err.emergency = "Emergency contact required";
    else if (!/^[6-9]\d{9}$/.test(pd.emergency)) err.emergency = "Enter valid 10-digit emergency number";
    if (!pd.reportingmanager) err.reportingmanager = "Reporting manager required";
    if (!pd.designation) err.designation = "Designation required";
    if (!pd.role) err.role = "Role required";

    setErrors(prev => ({ ...prev, personal: err }));
    return Object.keys(err).length === 0;
  };

  const validateQualification = () => {
    const err = {};
    const qd = qualificationData;
    if (!qd.sslcschool) err.sslcschool = "SSLC School required";
    if (!qd.sslcyearpass) err.sslcyearpass = "SSLC Year required";
    if (!qd.hscschoolname) err.hscschoolname = "HSC School required";
    if (!qd.hscyearpass) err.hscyearpass = "HSC Year required";
    if (!qd.ugdegree) err.ugdegree = "UG Degree required";
    if (!qd.ugstream) err.ugstream = "UG Stream required";
    if (!qd.ugyearpass) err.ugyearpass = "UG Year required";
    if (!qd.ugcgpa) err.ugcgpa = "UG CGPA required";
   

    setErrors(prev => ({ ...prev, qualification: err }));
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
    setErrors(prev => ({ ...prev, experience: expErrors }));
    return !expErrors.some(e => Object.keys(e).length > 0);
  };

  // ====================== STEP NAVIGATION ======================
  const handleStepChange = (step) => {
   
    setActiveSection(step);
  };

  // ====================== FINAL SUBMIT ======================
  const handleFinalSubmit = async () => {
    if (!validatePersonal()) return setActiveSection("personal");
    if (!validateQualification()) return setActiveSection("qualification");
    if (!validateExperience()) return setActiveSection("experience");

    const formData = new FormData();

    // Append all personal fields
    Object.keys(personalData).forEach((key) => {
      if (personalData[key] !== undefined && personalData[key] !== null) {
        formData.append(key, personalData[key]);
      }
    });

    // Append qualification & experience as JSON
    formData.append("qualification", JSON.stringify(qualificationData));
    formData.append("experience", JSON.stringify(experienceData));

    try {
      setLoading(true);

      await registerUser(formData);   // 🔥 send formData instead of JSON

      toast.success("Employee registered successfully!");

      // Reset form
      setPersonalData({
        username: "",
        password: "",
        employeeId: "",
        salutation: "",
        firstName: "",
        lastName: "",
        gender: "",
        dob: "",
        age: "",
        bloodgroup: "",
        martialstatus: "",
        presentaddress: "",
        permanentaddress: "",
        fathername: "",
        mothername: "",
        mobilenumber: "",
        aadharnumber: "",
        pannumber: "",
        uannumber: "",
        personalmailid: "",
        officialmailid: "",
        emergency: "",
        location: "",
        reportingmanager: "",
        designation: "",
        role: "employee",
        profileImage: null,   // 🔥 important
      });

      setQualificationData({});
      setExperienceData([
        {
          overallexperience: "",
          previousorgjoining: "",
          previousorgemployement: "",
          previouscompanyname: "",
          previousdesignation: "",
        },
      ]);

      setErrors({ personal: {}, qualification: {}, experience: [] });

      navigate("/");

    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  // ====================== JSX ======================
  return (
    <div className="register-container">
      <div className="d-flex ac-js my-2 register-header">
        <img src={logo} className="logo" alt="logo" />
        <h1 className="employee mt-2">
          {isView ? "Employee Profile" : "New Employee Registration"}
        </h1>
      </div>

      <div className="step-buttons">
        <button className={`step-btn ${activeSection === "personal" ? "active" : ""}`} onClick={() => handleStepChange("personal")}>Personal Details</button>
        <button className={`step-btn ${activeSection === "qualification" ? "active" : ""}`} onClick={() => handleStepChange("qualification")}>Qualification Details</button>
        <button className={`step-btn ${activeSection === "experience" ? "active" : ""}`} onClick={() => handleStepChange("experience")}>Experience Details</button>
      </div>

      <div className="form-card">
        {activeSection === "personal" && <PersonalDetails data={personalData} setData={setPersonalData} errors={errors.personal} disabled={isView} />}
        {activeSection === "qualification" && <QualificationDetails
          data={qualificationData}
          setData={setQualificationData}
          errors={errors.qualification}
          setErrors={(fieldErrors) =>
            setErrors((prev) => ({
              ...prev,
              qualification: fieldErrors,
            }))
          }
          disabled={isView}
        />}
        {activeSection === "experience" && <ExperienceDetails data={experienceData} setData={setExperienceData} errors={errors.experience} disabled={isView} />}
      </div>

      {!isView && (
        <button
          className="register_btn mt-4 mb-4"
          onClick={handleFinalSubmit}
          disabled={loading}
        >
          {loading ? "Registering..." : "Register Employee"}
        </button>
      )}
    </div>
  );
};

export default Register;
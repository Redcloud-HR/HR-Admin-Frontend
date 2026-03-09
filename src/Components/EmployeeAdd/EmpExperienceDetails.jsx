import React from "react";

const emptyExperience = {
  overallexperience: "",
  previousorgjoining: "",
  previousorgemployement: "",
  previouscompanyname: "",
  previousdesignation: "",
};

const EmpExperienceDetails = ({ data, setData, errors = [] }) => {
  const currentYear = new Date().getFullYear();

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const updated = [...data];
    updated[index][name] = value;
    setData(updated);
  };

  const addExperience = () => {
    setData([...data, { ...emptyExperience }]);
  };

  return (
    <>
      {data.map((exp, index) => (
        <div key={index} className="border rounded p-3 mb-4">
          <h6>Experience {index + 1}</h6>

          <div className="row g-3">
            {/* Overall Experience */}
            <div className="col-lg-4">
              <label className="form-label">Overall Experience *</label>
              <input
                name="overallexperience"
                className="form-control"
                value={exp.overallexperience}
                onChange={(e) => handleChange(index, e)}
              />
              {errors[index]?.overallexperience && (
                <small className="error-text">{errors[index].overallexperience}</small>
              )}
            </div>

            {/* Joining Year */}
            <div className="col-lg-4">
              <label className="form-label">Joining Year *</label>
              <input
                type="number"
                name="previousorgjoining"
                className="form-control"
                min="1950"
                max={currentYear}
                value={exp.previousorgjoining}
                onChange={(e) => handleChange(index, e)}
              />
              {errors[index]?.previousorgjoining && (
                <small className="error-text">{errors[index].previousorgjoining}</small>
              )}
            </div>

            {/* Employment Duration */}
            <div className="col-lg-4">
              <label className="form-label">Employment Duration *</label>
              <input
                name="previousorgemployement"
                className="form-control"
                value={exp.previousorgemployement}
                onChange={(e) => handleChange(index, e)}
              />
              {errors[index]?.previousorgemployement && (
                <small className="error-text">{errors[index].previousorgemployement}</small>
              )}
            </div>

            {/* Company Name */}
            <div className="col-lg-4">
              <label className="form-label">Company Name *</label>
              <input
                name="previouscompanyname"
                className="form-control"
                value={exp.previouscompanyname}
                onChange={(e) => handleChange(index, e)}
              />
              {errors[index]?.previouscompanyname && (
                <small className="error-text">{errors[index].previouscompanyname}</small>
              )}
            </div>

            {/* Designation */}
            <div className="col-lg-4">
              <label className="form-label">Designation *</label>
              <input
                name="previousdesignation"
                className="form-control"
                value={exp.previousdesignation}
                onChange={(e) => handleChange(index, e)}
              />
              {errors[index]?.previousdesignation && (
                <small className="error-text">{errors[index].previousdesignation}</small>
              )}
            </div>
          </div>
        </div>
      ))}

      <button type="button" className="btn btn-outline-primary mt-2" onClick={addExperience}>
        Add Another Experience +
      </button>
    </>
  );
};

export default EmpExperienceDetails;

import React from "react";

const emptyExperience = {
  overallexperience: "",
  previousorgjoining: "",
  previousorgemployement: "",
  previouscompanyname: "",
  previousdesignation: "",
};

const ProExperienceDetails = ({ data, setData, errors }) => {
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
            <div className="col-lg-4">
              <label className="form-label">Overall Experience *</label>
              <input
                name="overallexperience"
                className="form-control"
                value={exp.overallexperience || ""}
                onChange={(e) => handleChange(index, e)}
              />
              {errors[index]?.overallexperience && (
                <small className="error-text">{errors[index].overallexperience}</small>
              )}
            </div>
            {/* Add other experience fields similarly */}
          </div>
        </div>
      ))}
      <button type="button" className="btn btn-outline-primary mt-2" onClick={addExperience}>
        Add Another Experience +
      </button>
    </>
  );
};

export default ProExperienceDetails;

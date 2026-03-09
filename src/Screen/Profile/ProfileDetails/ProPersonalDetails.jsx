import React from "react";


const ProPersonalDetails = ({ data, setData, isView, errors }) => {

   const handleChange = (e) => {
    const { name, value, files } = e.target;
    setData({ ...data, [name]: files ? files[0] : value });
  };

   
    return (
        <div className="row g-3 ">
            <div className="col-lg-4">
                <label className="form-label">User Name <span className="danger">*</span></label>
                <input
                    name="username"
                    className="form-control"
                    value={data.username}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.username && <small className="error-text">{errors.username}</small>}
            </div>
            {!isView && (
                <div className="col-lg-4">
                    <label className="form-label">Password *</label>
                    <input
                        type="password"
                        name="password"
                        className="form-control"
                        value={data.password}
                        onChange={handleChange}
                    />
                </div>
            )}

            <div className="col-lg-4">
                <label className="form-label">Employee ID <span className="danger">*</span></label>
                <input
                    name="employeeId"
                    className="form-control"
                    value={data.employeeId}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.employeeId && <small className="error-text">{errors.employeeId}</small>}
            </div>

            <div className="col-lg-4">
                <label className="form-label">Salutation <span className="danger">*</span></label>
                <select
                    name="salutation"
                    className="form-select"
                    value={data.salutation}
                    onChange={handleChange}
                    disabled={isView}
                >
                    <option value="">Select</option>
                    <option>Mr</option>
                    <option>Miss</option>
                    <option>Mrs</option>
                </select>
                {errors.salutation && <small className="error-text">{errors.salutation}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">First Name <span className="danger">*</span></label>
                <input
                    name="firstName"
                    className="form-control"
                    value={data.firstName}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.firstName && <small className="error-text">{errors.firstName}</small>}
            </div>
            <div className="col-lg-4">
                <label className="form-label">Last Name <span className="danger">*</span></label>
                <input
                    name="lastName"
                    className="form-control"
                    value={data.lastName}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.lastName && <small className="error-text">{errors.lastName}</small>}

            </div>

            <div className="col-lg-4">
                <label className="form-label">Gender <span className="danger">*</span></label>
                <select
                    name="gender"
                    className="form-select"
                    value={data.gender}
                    onChange={handleChange}
                    disabled={isView}
                >
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                </select>
                {errors.gender && <small className="error-text">{errors.gender}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">Date of Birth <span className="danger">*</span></label>
                <input
                    type="date"
                    name="dob"
                    className="form-control"
                    value={data.dob}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.dob && <small className="error-text">{errors.dob}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">Age <span className="danger">*</span></label>
                <input
                    name="age"
                    className="form-control"
                    value={data.age}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.age && <small className="error-text">{errors.age}</small>}

            </div>
            <div className="border_">
                <span className="border-line"></span>
            </div>
            <div className="col-lg-4">
                <label className="form-label">Blood Group <span className="danger">*</span></label>
                <input
                    name="bloodgroup"
                    className="form-control"
                    value={data.bloodgroup}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.bloodgroup && <small className="error-text">{errors.bloodgroup}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">Martial Status <span className="danger">*</span></label>
                <input
                    name="martialstatus"
                    className="form-control"
                    value={data.martialstatus}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.martialstatus && <small className="error-text">{errors.martialstatus}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">Present Address <span className="danger">*</span></label>
                <input
                    name="presentaddress"
                    className="form-control"
                    value={data.presentaddress}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.presentaddress && <small className="error-text">{errors.presentaddress}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">Permanent Address <span className="danger">*</span></label>
                <input
                    name="permanentaddress"
                    className="form-control"
                    value={data.permanentaddress}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.permanentaddress && <small className="error-text">{errors.permanentaddress}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">Father Name <span className="danger">*</span></label>
                <input
                    name="fathername"
                    className="form-control"
                    value={data.fathername}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.fathername && <small className="error-text">{errors.fathername}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">Mother Name <span className="danger">*</span></label>
                <input
                    name="mothername"
                    className="form-control"
                    value={data.mothername}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.mothername && <small className="error-text">{errors.mothername}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">Mobile Number<span className="danger">*</span></label>
                <input
                    name="mobilenumber"
                    className="form-control"
                    value={data.mobilenumber}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.mobilenumber && <small className="error-text">{errors.mobilenumber}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">Aadhar Number<span className="danger">*</span></label>
                <input
                    name="aadharnumber"
                    className="form-control"
                    value={data.aadharnumber}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.aadharnumber && <small className="error-text">{errors.aadharnumber}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">PAN Number<span className="danger">*</span></label>
                <input
                    name="pannumber"
                    className="form-control"
                    value={data.pannumber}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.pannumber && <small className="error-text">{errors.pannumber}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">UAN Number<span className="danger">*</span></label>
                <input
                    name="uannumber"
                    className="form-control"
                    value={data.uannumber}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.uannumber && <small className="error-text">{errors.uannumber}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">Personal Mail ID<span className="danger">*</span></label>
                <input
                    name="personalmailid"
                    className="form-control"
                    value={data.personalmailid}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.personalmailid && <small className="error-text">{errors.personalmailid}</small>}

            </div>
            <div className="border_">
                <span className="border-line"></span>
            </div>
            <div className="col-lg-4">
                <label className="form-label">Location<span className="danger">*</span></label>
                <input
                    name="location"
                    className="form-control"
                    value={data.location}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.location && <small className="error-text">{errors.location}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">Emergency Contact Number<span className="danger">*</span></label>
                <input
                    name="emergency"
                    className="form-control"
                    value={data.emergency}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.emergency && <small className="error-text">{errors.emergency}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">Official Mail ID<span className="danger">*</span></label>
                <input
                    name="officialmailid"
                    className="form-control"
                    value={data.officialmailid}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.officialmailid && <small className="error-text">{errors.officialmailid}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">Reporting Manager<span className="danger">*</span></label>
                <input
                    name="reportingmanager"
                    className="form-control"
                    value={data.reportingmanager}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.reportingmanager && <small className="error-text">{errors.reportingmanager}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">Designation<span className="danger">*</span></label>
                <input
                    name="designation"
                    className="form-control"
                    value={data.designation}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.designation && <small className="error-text">{errors.designation}</small>}

            </div>
            <div className="col-lg-4">
                <label className="form-label">Role<span className="danger">*</span></label>
                <input
                    name="role"
                    className="form-control"
                    value={data.role}
                    onChange={handleChange}
                    disabled={isView}
                />
                {errors.role && <small className="error-text">{errors.role}</small>}

            </div>
            {/* <div className="col-lg-4">
                <label className="form-label">Profile Image<span className="danger">*</span></label>
                {!isView ? (
                    <input
                        type="file"
                        name="profileImage"
                        className="form-control"
                        accept="image/*"
                        onChange={handleChange}
                    />
                ) : (
                    data.profileImage && (
                        <img
                            src={data.profileImage}
                            alt="Profile"
                            style={{ width: "120px", borderRadius: "8px" }}
                        />
                    )
                )}

                {errors.profileImage && (
                    <small className="error-text">{errors.profileImage}</small>
                )}
            </div> */}

          
             

        </div>
    )
}

export default ProPersonalDetails

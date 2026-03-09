import React, { useEffect, useState } from "react";
import { getMyProfile } from "../../api/register";

const Header = () => {
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    getMyProfile()
      .then((res) => {
        setEmployee(res.data.employee);
      })
      .catch((err) => {
        console.error("Failed to fetch profile:", err);
      });
  }, []);

  if (!employee) return null;

  return (
    <div className="employee-header">
      <div className="employee-info">
        <h1>
          Name : <span>{employee.firstName} {employee.lastName}</span>
</h1>
        <h3>
          Employee ID : <span>{employee.employeeId}</span>
</h3>
         
      </div>

      <div className="employee-avatar">
        <img
          src={employee.profileImage}
          alt="Employee"
          onError={(e) => {
            e.target.src = "/default-avatar.png"; // fallback image
          }}
        />
      </div>
    </div>
  );
};

export default Header;
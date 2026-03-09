import React, { useEffect, useState } from "react";
import { getMyAdminProfile } from "../../api/admin";
import { person } from "../../assets/img";

const AdminHeader = () => {
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    getMyAdminProfile()
      .then((res) => {
        setAdmin(res.data.admin);
      })
      .catch((err) => {
        console.error("Failed to fetch admin profile:", err);
      });
  }, []);

  if (!admin) return null;

  return (
    <div className="employee-header">
      <div className="employee-info">
        <h1>
          Employee ID : <span>{admin.employeeId}</span>
        </h1>
        <h3>
          Name : <span>{admin.username}</span>
        </h3>
      </div>

      <div className="employee-avatar">
        <img
          src={admin.profileImage || person}
          alt="Admin"
          onError={(e) => {
            e.target.src = person;
          }}
        />
      </div>
    </div>
  );
};

export default AdminHeader;
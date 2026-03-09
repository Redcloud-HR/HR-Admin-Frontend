import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import FlutterDashIcon from "@mui/icons-material/FlutterDash";
import KeyboardDoubleArrowLeftIcon from "@mui/icons-material/KeyboardDoubleArrowLeft";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
import LogoutIcon from "@mui/icons-material/Logout";

import { Logo, dashboard_de, dashboard_ac, dashboard_active, dashboard_deactive, admin, lottery_active, lottery_deactive, role_active, role_deactive, payment_active, payment_deactive, help_active, help_deactive, logo, person_act, person_deact, employee_icon, file_upload, dashboard, payslip, confirm } from "../../assets/img";

const AdminProfileNavbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [popup, setPopup] = useState(false);
  const [lotteryOpen, setLotteryOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  /* ✅ Auto open lottery dropdown when route is /lottery/* */
  useEffect(() => {
    if (currentPath.startsWith("/lottery")) {
      setLotteryOpen(true);
    }
  }, [currentPath]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleLogout = () => {
    navigate("/");
    setPopup(false);
  };

  return (
    <div className={sidebarOpen ? "sidebar" : "close_sidebar"}>
      {/* ================= HEADER ================= */}
      <header>
        <div className="image_text pointer d-flex ac-jc  mt-2 Header_title">
          {sidebarOpen ? (
            <img src={logo} className="Login_title1" alt="logo" />
          ) : (
            <FlutterDashIcon style={{ fontSize: 40 }} />
          )}
        </div>
      </header>

      <div onClick={toggleSidebar} className="toggle_sidebar pointer">
        {sidebarOpen ? (
          <KeyboardDoubleArrowLeftIcon className="lefticonarrow" />
        ) : (
          <KeyboardDoubleArrowRightIcon className="righticonarrow" />
        )}
      </div>

      <div className="menu_bar">
        <ul className="menu_links ps-0">

          <li className="nav_link" onClick={() => navigate("/admin/dashboard")}>
            <h4 className={`ps-3 ${currentPath === "/admin/dashboard" ? "active_bar" : ""}`}>
              <img src={currentPath === "/admin/dashboard"? dashboard : dashboard} className="icon" alt="" />
              <span className="text ps-1">Dashboard</span>
            </h4>
          </li>

          <li className="nav_link" onClick={() => navigate("/Admin")}>
            <h4 className={`ps-3 ${currentPath === "/Admin" ? "active_bar" : ""}`}>
              <img src={currentPath === "/Admin" ?  admin : admin} className="icon" alt="" />
              <span className="text ps-1">Admin</span>
            </h4>
          </li>
          
          {/* 
          <li className="nav_link" onClick={() => navigate("/roles")}>
            <h4 className={`ps-3 ${currentPath === "/roles" ? "active_bar" : ""}`}>
              <img src={currentPath === "/roles" ? dashboard_active : dashboard_deactive} className="icon" alt="" />
              <span className="text ps-1">Roles</span>
            </h4>
          </li>
             */}
          <li className="nav_link" onClick={() => navigate("/employees-list")}>
            <h4 className={`ps-3 ${currentPath === "/employees-list" ? "active_bar" : ""}`}>
              <img src={currentPath === "/employees-list" ? employee_icon : employee_icon} className="icon" alt="" />
              <span className="text ps-1">Employees</span>
            </h4>
          </li>
           <li className="nav_link" onClick={() => navigate("/employeedocument")}>
            <h4 className={`ps-3 ${currentPath === "/employeedocument" ? "active_bar" : ""}`}>
              <img src={currentPath === "/employeedocument"  ? file_upload : file_upload} className="icon" alt="" />
              <span className="text ps-1">Details Upload</span>
            </h4>
          </li>
           <li className="nav_link" onClick={() => navigate("/payslip-generated")}>
            <h4 className={`ps-3 ${currentPath === "/payslip-generated"  ? "active_bar" : ""}`}>
              <img src={currentPath === "/payslip-generated"  ? payslip : payslip} className="icon" alt="" />
              <span className="text ps-1">PaySlip</span>
            </h4>
          </li>
              <li className="nav_link" onClick={() => navigate("/attendance-list")}>
            <h4 className={`ps-3 ${currentPath === "/attendance-list"  ? "active_bar" : ""}`}>
              <img src={currentPath === "/attendance-list"  ? confirm : confirm} className="icon" alt="" />
              <span className="text ps-1">Attendance</span>
            </h4>
          </li>
            <li className="nav_link" onClick={() => navigate("/admin-pending-list")}>
            <h4 className={`ps-3 ${currentPath === "/admin-pending-list"  ? "active_bar" : ""}`}>
              <img src={currentPath === "/admin-pending-list"  ? confirm : confirm} className="icon" alt="" />
              <span className="text ps-1">Confirm</span>
            </h4>
          </li>

    



        </ul>
      </div>

      <div className="d-flex ac-jb py-3 px-2 bg-primary2 pointer" onClick={() => setPopup(true)}>
        <h4 className="f4 mb-0 ms-4">Logout</h4>
        <LogoutIcon />
      </div>

      {popup && (
        <div className="img-popup-design">
          <div className="img-popup">
            <p>Are you sure you want to logout?</p>
            <div className="d-flex ac-jb px-2 mt-5">
              <button onClick={() => setPopup(false)} className="no-btn w-40">No</button>
              <button onClick={handleLogout} className="yes-btn w-40">Yes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProfileNavbar;

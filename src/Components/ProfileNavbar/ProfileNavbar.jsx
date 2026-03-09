import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import FlutterDashIcon from "@mui/icons-material/FlutterDash";
import KeyboardDoubleArrowLeftIcon from "@mui/icons-material/KeyboardDoubleArrowLeft";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
import LogoutIcon from "@mui/icons-material/Logout";
import DashboardIcon from '@mui/icons-material/Dashboard';

import { Logo, dashboard, dashboard_ac, dashboard_active, dashboard_deactive, user_active, user_deactive, lottery_active, lottery_deactive, role_active, role_deactive, payment_active, payment_deactive, help_active, help_deactive, logo, person_act, person_deact, attendance_act, attendance_deact, time_act, time_deact, document_act, document_deact, payroll_act, payroll_deact, payslip, file_upload, attendance, profile, time_sheet } from "../../assets/img";

const ProfileNavbar = () => {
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

          <li className="nav_link" onClick={() => navigate("/employee/dashboard")}>
            <h4 className={`ps-3 ${currentPath === "/employee/dashboard" ? "active_bar" : ""}`}>
              <img src={currentPath === "/employee/dashboard" ? dashboard : dashboard} className="icon1" alt="" />
              <span className="text ps-1">Dashboard</span>
            </h4>
          </li>

          <li className="nav_link" onClick={() => navigate("/profile")}>
            <h4
              className={`ps-3 ${currentPath === "/profile" || currentPath.startsWith("/register-view")
                ? "active_bar"
                : ""
                }`}
            >
              <img
                src={currentPath === "/profile" || currentPath.startsWith("/register-view")
                  ? profile
                  : profile}
                className="icon"
                alt=""
              />
              <span className="text ps-1">Profile</span>
            </h4>
          </li>

          <li className="nav_link" onClick={() => navigate("/attendance")}>
            <h4 className={`ps-3 ${currentPath === "/attendance" ? "active_bar" : ""}`}>
              <img src={currentPath === "/attendance" ? attendance : attendance} className="icon" alt="" />
              <span className="text ps-1">Attendance</span>
            </h4>
          </li>
          <li className="nav_link" onClick={() => navigate("/time-sheet")}>
            <h4 className={`ps-3 ${currentPath === "/time-sheet" ? "active_bar" : ""}`}>
              <img src={currentPath === "/time-sheet" ? time_sheet:time_sheet}className="icon" alt="" />
              <span className="text ps-1">Time Sheet</span>
            </h4>
          </li>
          <li className="nav_link" onClick={() => navigate("/document-view")}>
            <h4 className={`ps-3 ${currentPath === "/document-view" ? "active_bar" : ""}`}>
              <img src={currentPath === "/document-view" ? file_upload : file_upload} className="icon" alt="" />
              <span className="text ps-1">Document</span>
            </h4>
          </li>

          <li className="nav_link" onClick={() => navigate("/payroll")}>
            <h4 className={`ps-3 ${currentPath === "/payroll" ? "active_bar" : ""}`}>
              <img src={currentPath === "/payroll" ? payslip : payslip} className="icon" alt="" />
              <span className="text ps-1">Payroll</span>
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

export default ProfileNavbar;

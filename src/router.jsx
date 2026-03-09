import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "bootstrap/dist/css/bootstrap.min.css";


import "./assets/style/style.scss";
import "./assets/style/color.scss";
import "./assets/style/fonts.scss";
import "./assets/style/heights.scss";
import "./assets/style/widths.scss";
import "./assets/style/responsive.scss";
import "./assets/style/custome.scss";

import React from "react";
import { Route, Routes } from "react-router-dom";
import Login from "./Screen/Auth/Login/Login";
import Welcome from "./Screen/Auth/Welcome/Welcome";
import MainPage from "./Screen/Auth/MainPage/MainPage";
import Register from "./Screen/Auth/Register/Register";
import Layout from "./Components/Layout/Layout";
import PrivateRoutes from "./Components/PrivateRouter/PrivateRouter";

import Profile from "./Screen/Profile/Profile";
import Attendance from "./Screen/Attendance/Attendance";
import TimeSheet from "./Screen/TimeSheet/TimeSheet";
import Payroll from "./Screen/Payroll/Payroll";
import ProfileEdit from "./Screen/Profile/ProfileEdit";
import AdminLayout from "./Components/Layout/AdminLayout";
import Admin from "./Screen/Admin/Admin/Admin";
import AdminAddEdit from "./Screen/Admin/Admin/AdminAdd";
import Employees from "./Screen/Admin/Employee/Employees";
import AddEmployee from "./Screen/Admin/Employee/AddEmployee";
import EmployeeDocuments from "./Screen/Admin/DetailsUpload/EmployeeDocuments";
import PayslipGenerated from "./Screen/Admin/PayslipGenerated/PayslipGenerated";
import EmployeeDocumentView from "./Screen/EmployeeDocumentView/EmployeeDocumentView";
import EmployeeDashboard from "./Screen/Dashboard/Dashboard";
import AdminPendingList from "./Screen/Admin/Confirm/AdminPendingList";
import AdminDashboard from "./Screen/Admin/Dashboard/Dashboard";
import AdminAttandence from "./Screen/Admin/AttandanceDetails/AdminAttandence";




const AppRouter = () => {
    return (
        <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/main-page" element={<MainPage />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            {/* ADMIN ROUTES */}
            <Route element={<PrivateRoutes allowedRoles={["admin", "superadmin"]} />}>
                <Route element={<AdminLayout />}>
                    <Route path="/admin/dashboard" element={<AdminDashboard />} />
                    <Route path="/Admin" element={<Admin />} />
                    <Route path="/admin/add" element={<AdminAddEdit />} />
                    <Route path="/admin/edit/:id" element={<AdminAddEdit />} />
                    <Route path="/employees-list" element={<Employees />} />
                    <Route path="/employee/add" element={<AddEmployee />} />
                    <Route path="/employee/edit/:id" element={<AddEmployee />} />
                    <Route path="/employeedocument" element={<EmployeeDocuments />} />
                    <Route path="/payslip-generated" element={<PayslipGenerated />} />
                      <Route path="/admin-pending-list" element={<AdminPendingList />}/>
                                            <Route path="/attendance-list" element={<AdminAttandence />}/>






                </Route>
            </Route>

            <Route element={<PrivateRoutes allowedRole={["employee"]} />}>
                <Route element={<Layout />}>
                    <Route path="/employee/dashboard" element={<EmployeeDashboard/>}/>
                    <Route path="/profile" element={<Profile />} />
                   

                    <Route path="/register-view/:id" element={<Register />} />
                    <Route path="/attendance" element={<Attendance />} />
                    <Route path="/time-sheet" element={<TimeSheet />} />
                                        <Route path="/document-view" element={<EmployeeDocumentView />} />

                    <Route path="/payroll" element={<Payroll />} />

                </Route>
            </Route>
        </Routes>
    );
};

export default AppRouter;

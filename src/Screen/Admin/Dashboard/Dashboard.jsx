import React, { useEffect, useState, useMemo } from "react";
import { getDashboardStats } from "../../../api/register";
import { Table } from "../../../Components/Table/Table";
import toast from "react-hot-toast";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await getDashboardStats();
      setStats(res.data);
      setEmployees(res.data.recentEmployees || []);
    } catch (error) {
      toast.error("Dashboard load failed");
    } finally {
      setLoading(false);
    }
  };

  /* ------------------ TABLE COLUMNS ------------------ */
  const columns = useMemo(
    () => [
      {
        Header: "S.No",
        Cell: ({ row }) => <span>{row.index + 1}</span>,
      },
      {
        Header: "Name",
        accessor: (row) => `${row.firstName} ${row.lastName}`,
      },
      {
        Header: "Employee ID",
        accessor: "employeeId",
      },
      {
        Header: "Email",
        accessor: "officialmailid",
      },
      {
        Header: "Status",
        accessor: "status",
      },
    ],
    []
  );

  /* ------------------ PIE CHART DATA ------------------ */
  const chartData = {
    labels: ["Pending", "Approved", "Rejected"],
    datasets: [
      {
        data: [
          stats.pendingEmployees || 0,
          stats.approvedEmployees || 0,
          stats.rejectedEmployees || 0,
        ],
        backgroundColor: ["#f6c23e", "#1cc88a", "#e74a3b"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="admin-dashboard-wrapper">

      <h2 className="admin-dashboard-title">Admin Dashboard</h2>

      {/* ================== STAT CARDS ================== */}
      <div className="admin-dashboard-grid">

        <div className="admin-stat-card blue">
          <h3>{stats.totalEmployees || 0}</h3>
          <p>Total Employees</p>
        </div>

        <div className="admin-stat-card yellow">
          <h3>{stats.pendingEmployees || 0}</h3>
          <p>Pending</p>
        </div>

        <div className="admin-stat-card green">
          <h3>{stats.approvedEmployees || 0}</h3>
          <p>Approved</p>
        </div>

        <div className="admin-stat-card red">
          <h3>{stats.rejectedEmployees || 0}</h3>
          <p>Rejected</p>
        </div>

      </div>

      {/* ================== CHART SECTION ================== */}
      <div className="admin-chart-section">
        <div className="chart-box">
          <h4>Status Overview</h4>
          <Pie data={chartData} />
        </div>
      </div>

      {/* ================== TABLE SECTION ================== */}
      <div className="admin-table-section">
        <h4>Recent Employees</h4>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <Table columns={columns} data={employees} />
        )}
      </div>

    </div>
  );
};

export default AdminDashboard;
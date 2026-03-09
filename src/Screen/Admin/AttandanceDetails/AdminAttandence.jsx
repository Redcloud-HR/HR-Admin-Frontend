import { Table } from "../../../Components/Table/Table";
import React, { useMemo, useState, useEffect } from "react";
import toast from "react-hot-toast";
import { adminOverallReportAPI } from "../../../api/attendance"; // adjust path
import DateFilter from "../../../Components/Date/DateFilter";

const AdminAttendance = () => {
  const [search, setSearch] = useState("");
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");
const [fromDate, setFromDate] = useState("");
const [toDate, setToDate] = useState("");

useEffect(() => {
  fetchAttendance();
}, [search, statusFilter, fromDate, toDate]);

  // ✅ FETCH FUNCTION (YOU MISSED THIS)
const fetchAttendance = async () => {
  try {
    setLoading(true);

    const res = await adminOverallReportAPI({
      search,
      status: statusFilter,
      fromDate,
      toDate,
    });

    setEmployees(res.data || []);
  } catch (error) {
    toast.error("Failed to load attendance report");
    setEmployees([]);
  } finally {
    setLoading(false);
  }
};
  // ✅ Search Filter (Frontend)
  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [employees, search]);

  const tableData = useMemo(() => {
    return filteredEmployees.map((emp) => ({
      employeeid: emp.employeeId,
      name: emp.name,
      email: emp.email,
      present: emp.present,
      absent: emp.absent,
    }));
  }, [filteredEmployees]);

  const columns = useMemo(
    () => [
      {
        Header: "S.No",
        Cell: ({ row }) => <span>{row.index + 1}</span>,
      },
      {
        Header: "Employee ID",
        accessor: "employeeid",
      },
      {
        Header: "Name",
        accessor: "name",
      },
      {
        Header: "Email",
        accessor: "email",
      },
      {
        Header: "Present",
        accessor: "present",
      },
      {
        Header: "Absent",
        accessor: "absent",
      },
    ],
    []
  );

  return (
    <div className="container employee-page">
      <div className="top-section">
        <div className="filters">
                <DateFilter
          fromDate={fromDate}
          toDate={toDate}
          setFromDate={setFromDate}
          setToDate={setToDate}
        />
          <input
            type="text"
            placeholder="Search employee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          
        <select
          className="form-select w-25"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
          <option value="Late">Late</option>
          <option value="Half Day">Half Day</option>
        </select>
      
        </div>
      </div>

      <Table columns={columns} data={tableData} loading={loading} />
    </div>
  );
};

export default AdminAttendance;
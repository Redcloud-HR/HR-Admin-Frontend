import React, { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Table } from "../../../Components/Table/Table";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import { getAdminsList, deleteAdmin } from "../../../api/admin";

const Admin = () => {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [admins, setAdmins] = useState([]);
    const [loading, setLoading] = useState(false);
    const role = localStorage.getItem("role");


    // ✅ Fetch Admins
    useEffect(() => {
        fetchAdmins();
    }, []);

    const fetchAdmins = async () => {
        try {
            setLoading(true);
            const res = await getAdminsList();

            // If API directly returns array
            if (Array.isArray(res.data)) {
                setAdmins(res.data);
            }
            // If API returns { data: [...] }
            else if (Array.isArray(res.data.data)) {
                setAdmins(res.data.data);
            } else {
                setAdmins([]);
            }
        } catch (error) {
            console.error("Error fetching admins:", error);
        } finally {
            setLoading(false);
        }
    };

    // ✅ Table Columns
    const columns = useMemo(
        () => [
            {
                Header: "S.No",
                Cell: ({ row }) => <span>{row.index + 1}</span>,
            },
            {
                Header: "Name",
                accessor: "username",
            },
            {
                Header: "Employee ID",
                accessor: "employeeId",
            },
            {
                Header: "Email",
                accessor: "email",
            },
            {
                Header: "Mobile",
                accessor: "phone",
            },
            {
                Header: "Role",
                accessor: "role",
                Cell: ({ value }) => (
                    <span
                        className={`role-badge ${value?.toLowerCase() === "super admin" ? "super" : "admin"
                            }`}
                    >
                        {value}
                    </span>
                ),
            },
            {
                Header: "Status",
                accessor: "status",
                Cell: ({ value }) => (
                    <span
                        className={`status-badge ${value === "Active" ? "active" : "blocked"
                            }`}
                    >
                        {value || "Active"}
                    </span>
                ),
            },
            {
                Header: "Actions",
                Cell: ({ row }) =>
                    role === "superadmin" && (
                        <div className="action-icons">
                            <EditIcon
                                style={{ cursor: "pointer", marginRight: "10px" }}
                                onClick={() =>
                                    navigate(`/admin/edit/${row.original._id}`)
                                }
                            />
                            <DeleteIcon
                                style={{ cursor: "pointer", color: "red" }}
                                onClick={async () => {
                                    const confirmDelete = window.confirm("Are you sure?");
                                    if (!confirmDelete) return;

                                    try {
                                        await deleteAdmin(row.original._id);
                                        alert("Deleted successfully");
                                        fetchAdmins();
                                    } catch (error) {
                                        alert(error.response?.data?.message);
                                    }
                                }}
                            />
                        </div>
                    ),
            }

        ],
        [navigate]
    );

    // ✅ Search Filter
    const data = useMemo(() => {
        return admins.filter((admin) => {
            const searchText = search.toLowerCase();

            return (
                admin?.username?.toLowerCase().includes(searchText) ||
                admin?.email?.toLowerCase().includes(searchText) ||
                admin?.employeeId?.toLowerCase().includes(searchText)
            );
        });
    }, [admins, search]);

    return (
        <div className="container">
            <div className="top-bar d-flex ac-jb">
                <h2>Admin Management</h2>

                {role === "superadmin" && (
                    <button
                        className="add-btn"
                        onClick={() => navigate("/admin/add")}
                    >
                        <AddIcon /> Add Admin
                    </button>
                )}

            </div>

            <input
                type="text"
                placeholder="Search admin..."
                className="search-input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {loading ? (
                <p>Loading...</p>
            ) : (
                <Table columns={columns} data={data} />
            )}
        </div>
    );
};

export default Admin;

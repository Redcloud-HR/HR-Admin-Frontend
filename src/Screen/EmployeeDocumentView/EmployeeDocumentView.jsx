import React, { useEffect, useState } from "react";
import { getEmployeeDocuments } from "../../api/employeeDocument";
import { getUser } from "../../utils/Storage";

const EmployeeDocumentView = () => {
  const user = getUser();
  const [documents, setDocuments] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch documents safely
  const fetchDocuments = async () => {
    if (!user?.employeeId) return setError("Employee ID not found");
    setLoading(true);
    try {
      const res = await getEmployeeDocuments(user.employeeId);
      if (res.data?.data) {
        setDocuments(res.data.data);
        setError("");
      } else {
        setDocuments(null);
        setError("No documents found");
      }
    } catch (err) {
      setDocuments(null);
      setError("Failed to fetch documents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, [user]);

  const formatLabel = (key) =>
    key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toUpperCase());

  const isImage = (url) => /\.(jpe?g|png|gif)$/i.test(url);
  const isPDF = (url) => /\.pdf$/i.test(url);

  return (
    <div className="doc-view-container" style={{ padding: "20px" }}>
      <h2>Your Documents</h2>
      {loading && <p>Loading documents...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

    {documents && (
  <div className="doc-grid" style={{ display: "grid", gap: "20px" }}>
    {Object.entries(documents)
      .filter(([key]) => key !== "_id" && key !== "employee" && key !== "__v")
      .map(([key, url]) => (
        url && (
          <div
            key={key}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "8px",
            }}
          >
            <p style={{ fontWeight: "bold" }}>
              {key.replace(/([A-Z])/g, " $1")}
            </p>

            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-block",
                marginTop: "10px",
                padding: "6px 12px",
                backgroundColor: "#007bff",
                color: "#fff",
                borderRadius: "4px",
                textDecoration: "none",
              }}
            >
              Download PDF
            </a>
          </div>
        )
      ))}
  </div>
)}
    </div>
  );
};

export default EmployeeDocumentView;
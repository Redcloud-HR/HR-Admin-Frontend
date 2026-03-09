import API from "./api";
import {
  UPLOAD_EMPLOYEE_DOCUMENTS,
  GET_EMPLOYEE_DOCUMENTS,
} from "./endpoint";

// ✅ Upload Documents (Admin)
export const uploadEmployeeDocuments = (id, formData) => {
  return API.post(`${UPLOAD_EMPLOYEE_DOCUMENTS}/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// ✅ Get Documents (Employee)
export const getEmployeeDocuments = (id) => {
  return API.get(`${GET_EMPLOYEE_DOCUMENTS}/${id}`);
};

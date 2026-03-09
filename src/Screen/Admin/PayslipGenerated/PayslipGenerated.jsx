import React, { useState, useRef, useMemo } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { logo } from "../../../assets/img";

const GeneratePayslip = () => {
    const payslipRef = useRef(null);

    const [formData, setFormData] = useState({
        employeeName: "",
        employeeId: "",
        department: "",
        designation: "",
        location: "",
        month: "",
        doj: "",
        uan: "",
        pfno: "",
        bankName: "",
        accountNo: "",
        pan: "",

        daysmonth: 30,
        lop: 0,
        dayspayable: 30,

        basic: 0,
        hra: 0,
        conveyance: 0,
        specialAllowance: 0,
        medical: 0,
        bonus: 0,
        otherIncome: 0,

        pf: 0,
        esi: 0,
        professionalTax: 0,
        incomeTax: 0,
        loan: 0,
        otherDeduction: 0,
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]:
                e.target.type === "number"
                    ? Number(e.target.value)
                    : e.target.value,
        });
    };

    /* ===== CALCULATIONS ===== */

    const grossSalary = useMemo(() => {
        return (
            formData.basic +
            formData.hra +
            formData.conveyance +
            formData.specialAllowance +
            formData.medical +
            formData.bonus +
            formData.otherIncome
        );
    }, [formData]);

    const totalDeductions = useMemo(() => {
        return (
            formData.pf +
            formData.esi +
            formData.professionalTax +
            formData.incomeTax +
            formData.loan +
            formData.otherDeduction
        );
    }, [formData]);

    const netSalary = useMemo(() => {
        return grossSalary - totalDeductions;
    }, [grossSalary, totalDeductions]);

    /* ===== PDF DOWNLOAD ===== */

    const downloadPDF = async () => {
        if (!payslipRef.current) return;

        const canvas = await html2canvas(payslipRef.current, {
            scale: 2,
            useCORS: true,
        });

        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");
        const imgWidth = 210;
        const pageHeight = 295;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        let heightLeft = imgHeight;
        let position = 0;

        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        while (heightLeft > 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }

        pdf.save(`${formData.employeeName || "Payslip"}.pdf`);
    };

    return (
        <div className="payslip-container">
            {/* ===== FORM ===== */}
            <div className="payslip-form">
                <h2>Complete Payroll Generator</h2>

                <input name="employeeName" placeholder="Employee Name" onChange={handleChange} />
                <input name="employeeId" placeholder="Employee ID" onChange={handleChange} />
                <input name="department" placeholder="Department" onChange={handleChange} />
                <input name="designation" placeholder="Designation" onChange={handleChange} />
                <input name="location" placeholder="Location" onChange={handleChange} />
                <input name="month" placeholder="Month & Year" onChange={handleChange} />
                <input name="doj" placeholder="Date of Joining" onChange={handleChange} />
                <input name="uan" placeholder="UAN Number" onChange={handleChange} />
                <input name="pfno" placeholder="PF Number" onChange={handleChange} />
                <input name="bankName" placeholder="Bank Name" onChange={handleChange} />
                <input name="accountNo" placeholder="Account Number" onChange={handleChange} />
                <input name="pan" placeholder="PAN Number" onChange={handleChange} />

                <h4>Earnings</h4>
                <input type="number" name="basic" placeholder="Basic" onChange={handleChange} />
                <input type="number" name="hra" placeholder="HRA" onChange={handleChange} />
                <input type="number" name="conveyance" placeholder="Conveyance" onChange={handleChange} />
                <input type="number" name="specialAllowance" placeholder="Special Allowance" onChange={handleChange} />
                <input type="number" name="medical" placeholder="Medical" onChange={handleChange} />
                <input type="number" name="bonus" placeholder="Bonus" onChange={handleChange} />
                <input type="number" name="otherIncome" placeholder="Other Income" onChange={handleChange} />

                <h4>Deductions</h4>
                <input type="number" name="pf" placeholder="PF" onChange={handleChange} />
                <input type="number" name="esi" placeholder="ESI" onChange={handleChange} />
                <input type="number" name="professionalTax" placeholder="Professional Tax" onChange={handleChange} />
                <input type="number" name="incomeTax" placeholder="Income Tax" onChange={handleChange} />
                <input type="number" name="loan" placeholder="Loan Deduction" onChange={handleChange} />
                <input type="number" name="otherDeduction" placeholder="Other Deduction" onChange={handleChange} />
            </div>

            <div className="preview-section exact-design" ref={payslipRef}>
                {/* HEADER */}
                <div className="header-row">
                    <div>
                        <h3>RedCloud Soft Solutions Private Limited</h3>
                        <p>
                            173,6th Floor, Block B, TECCI Park, OMR, Sholinganallur,
                            Chennai - 600119
                        </p>
                    </div>
                    <img
                        src={logo}
                        alt="logo"
                        className="payslip-logo"
                        crossOrigin="anonymous"
                    />
                </div>

                <div className="payslip-title">PAYSLIP</div>

                {/* EMPLOYEE DETAILS TABLE */}
                <table className="details-table">
                    <tbody>
                        <tr>
                            <td>EMP NO : {formData.employeeId}</td>
                            <td>Month & year</td>
                            <td>{formData.month}</td>
                            <td>Days In Month</td>
                            <td>{formData.daysmonth}</td>
                        </tr>
                        <tr>
                            <td>NAME : {formData.employeeName}</td>
                            <td>D.O.J</td>
                            <td>{formData.doj}</td>
                            <td>LOP</td>
                            <td>{formData.lop}</td>
                        </tr>
                        <tr>
                            <td>DESIGNATION : {formData.designation}</td>
                            <td>UAN</td>
                            <td>{formData.uan}</td>
                            <td>Days Of Payable</td>
                            <td>{formData.dayspayable}</td>
                        </tr>
                        <tr>
                            <td>LOCATION : {formData.location}</td>
                            <td>PF NO</td>
                            <td>{formData.pfno}</td>
                            <td></td>
                            <td></td>
                        </tr>
                    </tbody>
                </table>

                {/* SALARY TABLE */}
                <table className="salary-table">
                    <thead>
                        <tr className="black-head">
                            <th colSpan="4">Earnings (INR)</th>
                            <th colSpan="2">Deductions (INR)</th>
                        </tr>
                        <tr>
                            <th>Rate of Salary/Wages</th>
                            <th>Actual</th>
                            <th>Current</th>
                            <th>Arrear</th>
                            <th></th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <td>Basic</td>
                            <td>{formData.basic}</td>
                            <td>{formData.basic}</td>
                            <td>0</td>
                            <td>PF</td>
                            <td>{formData.pf}</td>
                        </tr>

                        <tr>
                            <td>House Rent Allowance</td>
                            <td>{formData.hra}</td>
                            <td>{formData.hra}</td>
                            <td>0</td>
                            <td>ESI</td>
                            <td>{formData.esi}</td>
                        </tr>

                        <tr>
                            <td>Conveyance Allowance</td>
                            <td>{formData.conveyance}</td>
                            <td>{formData.conveyance}</td>
                            <td>0</td>
                            <td>Professional Tax</td>
                            <td>{formData.professionalTax}</td>
                        </tr>

                        <tr>
                            <td>Special Allowance</td>
                            <td>{formData.specialAllowance}</td>
                            <td>{formData.specialAllowance}</td>
                            <td>0</td>
                            <td>Income Tax</td>
                            <td>{formData.incomeTax}</td>
                        </tr>

                        <tr>
                            <td>Medical Allowance</td>
                            <td>{formData.medical}</td>
                            <td>{formData.medical}</td>
                            <td>0</td>
                            <td>Loan Deduction</td>
                            <td>{formData.loan}</td>
                        </tr>

                        <tr>
                            <td>Bonus</td>
                            <td>{formData.bonus}</td>
                            <td>{formData.bonus}</td>
                            <td>0</td>
                            <td>Other Deduction</td>
                            <td>{formData.otherDeduction}</td>
                        </tr>

                        <tr>
                            <td>Other Income</td>
                            <td>{formData.otherIncome}</td>
                            <td>{formData.otherIncome}</td>
                            <td>0</td>
                            <td></td>
                            <td></td>
                        </tr>

                        {/* GROSS + TOTAL */}
                        <tr className="bold-row">
                            <td>Gross</td>
                            <td>######</td>
                            <td>{grossSalary}</td>
                            <td>0</td>
                            <td>Total Deductions</td>
                            <td>{totalDeductions}</td>
                        </tr>

                        {/* NET */}
                        <tr className="bold-row">
                            <td colSpan="4">Net Payable Amount (in INR)</td>
                            <td colSpan="2">{netSalary}</td>
                        </tr>
                    </tbody>
                </table>

                <div className="footer-line">
                    Credited in {formData.accountNo} SB A/C with {formData.bankName}
                    <div className="signature">Authorised Signatory</div>
                </div>
            </div>

            <div style={{ textAlign: "center", marginTop: "20px" }}>
                <button onClick={downloadPDF} className="download-btn">
                    Download Payslip PDF
                </button>
            </div>
        </div>
    );
};

export default GeneratePayslip;
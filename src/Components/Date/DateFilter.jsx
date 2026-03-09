import React from "react";

const DateFilter = ({ fromDate, toDate, setFromDate, setToDate }) => {
  return (
    <div className="d-flex gap-2">
      <div>
        <label>From</label>
        <input
          type="date"
          className="form-control"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />
      </div>

      <div>
        <label>To</label>
        <input
          type="date"
          className="form-control"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />
      </div>
    </div>
  );
};

export default DateFilter;

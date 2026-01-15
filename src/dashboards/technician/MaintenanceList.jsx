import React, { useEffect, useState } from "react";
import {
  getAllMaintenance,
  updateMaintenance,
  deleteMaintenance
} from "../../api/maintenanceService";

const MaintenanceList = () => {
  const [maintenanceList, setMaintenanceList] = useState([]);

  const fetchMaintenance = () => {
    getAllMaintenance()
      .then(res => setMaintenanceList(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchMaintenance();
  }, []);

  const handleUpdate = (id, updatedData) => {
    updateMaintenance(id, updatedData)
      .then(fetchMaintenance)
      .catch(err => console.error(err));
  };

  const handleDelete = (id) => {
    deleteMaintenance(id)
      .then(fetchMaintenance)
      .catch(err => console.error(err));
  };

  const formatDate = (date) => {
    if (!date || date === "1970-01-01") return "-";
    return new Date(date).toLocaleDateString();
  };

  return (
    <div>
      <h2>Maintenance Tasks</h2>

      <table className="maintenance-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Equipment</th>
            <th>Status</th>
            <th>Scheduled Date</th>
            <th>Completed Date</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>

       <tbody>
  {maintenanceList.map(m => (
    <tr key={m.id}>
      <td>{m.id}</td>
      <td>{m.equipment?.name || "-"}</td>
      <td>{m.status || "PENDING"}</td>
      <td>{formatDate(m.scheduledDate)}</td>
      <td>{formatDate(m.completedDate)}</td>
      <td>{m.description}</td>
      <td>
        <button className="btn btn-success"
  onClick={() =>
    handleUpdate(m.id, {
      ...m,
      status: "COMPLETED",
      completedDate: new Date().toISOString()
    })
  }
  disabled={m.status === "COMPLETED"}
>
  Complete
</button>

        <button className="btn btn-success" onClick={() => handleDelete(m.id)}>Delete</button>
      </td>
    </tr>
  ))}
</tbody>

      </table>
    </div>
  );
};

export default MaintenanceList;

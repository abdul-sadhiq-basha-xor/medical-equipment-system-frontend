import React, { useState, useEffect } from "react";
import { getMyHospitals, getHospitalEquipment,scheduleMaintenance } from "../../api/hospitalService";

const ScheduleMaintenancePage = () => {
  const [hospitals, setHospitals] = useState([]);
  const [selectedHospitalId, setSelectedHospitalId] = useState("");
  const [equipmentList, setEquipmentList] = useState([]);
  const [selectedEquipmentId, setSelectedEquipmentId] = useState("");
  const [status, setStatus] = useState("Pending"); // default status
  const [scheduleDate, setScheduleDate] = useState("");
  const [completedDate, setCompletedDate] = useState(""); // initially empty
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  // Fetch hospitals for dropdown
  useEffect(() => {
    getMyHospitals()
      .then((res) => {
        setHospitals(res.data);
        if (res.data.length > 0) setSelectedHospitalId(res.data[0].id);
      })
      .catch((err) => console.error(err));
  }, []);

  // Fetch equipment list when hospital changes
  useEffect(() => {
    if (!selectedHospitalId) return;

    getHospitalEquipment(selectedHospitalId)
      .then((res) => {
        setEquipmentList(res.data);
        if (res.data.length > 0) setSelectedEquipmentId(res.data[0].id);
      })
      .catch((err) => console.error(err));
  }, [selectedHospitalId]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedEquipmentId) return;

    const maintenanceData = {
      status,
      scheduledDate: scheduleDate, // <-- must match entity field
      completedDate: completedDate || null,
      description,
    };

    scheduleMaintenance(selectedEquipmentId, maintenanceData)
      .then((res) => setMessage("Maintenance scheduled successfully!"))
      .catch((err) => {
        console.error(err);
        setMessage("Failed to schedule maintenance");
      });
  };

  return (
    <div>
      <h2>Schedule Maintenance</h2>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Hospital:</label>
          <select
            value={selectedHospitalId}
            onChange={(e) => setSelectedHospitalId(e.target.value)}
          >
            {hospitals.map((h) => (
              <option key={h.id} value={h.id}>
                {h.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Equipment:</label>
          <select
            value={selectedEquipmentId}
            onChange={(e) => setSelectedEquipmentId(e.target.value)}
          >
            {equipmentList.map((eq) => (
              <option key={eq.id} value={eq.id}>
                {eq.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Status:</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Pending">Pending</option>
            <option value="Scheduled">Scheduled</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div>
          <label>Schedule Date:</label>
          <input
            type="date"
            value={scheduleDate}
            onChange={(e) => setScheduleDate(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Completed Date (optional):</label>
          <input
            type="date"
            value={completedDate}
            onChange={(e) => setCompletedDate(e.target.value)}
          />
        </div>

        <div>
          <label>Description:</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <button className="btn btn-success" type="submit">Schedule Maintenance</button>
      </form>
    </div>
  );
};

export default ScheduleMaintenancePage;

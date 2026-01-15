import React, { useState, useEffect } from "react";
import { getMyHospitals,getHospitalEquipment } from "../../api/hospitalService";

const ViewEquipment = () => {
  const [hospitals, setHospitals] = useState([]);
  const [selectedHospitalId, setSelectedHospitalId] = useState("");
  const [equipmentList, setEquipmentList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch all hospitals on mount
  useEffect(() => {
    getMyHospitals()
      .then((res) => {
        setHospitals(res.data);
        if (res.data.length > 0) setSelectedHospitalId(res.data[0].id); // select first by default
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch hospitals");
      });
  }, []);

  // Fetch equipment when hospital selection changes
  useEffect(() => {
    if (!selectedHospitalId) return;

    setLoading(true);
    getHospitalEquipment(selectedHospitalId)
      .then((res) => {
        setEquipmentList(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch equipment");
        setLoading(false);
      });
  }, [selectedHospitalId]);

  return (
    <div>
      <h2>View Hospital Equipment</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div>
        <label>Select Hospital: </label>
        <select
          value={selectedHospitalId}
          onChange={(e) => setSelectedHospitalId(e.target.value)}
        >
          {hospitals.map((hospital) => (
            <option key={hospital.id} value={hospital.id}>
              {hospital.name} ({hospital.location})
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading equipment...</p>
      ) : equipmentList.length === 0 ? (
        <p>No equipment found for this hospital.</p>
      ) : (
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {equipmentList.map((eq) => (
              <tr key={eq.id}>
                <td>{eq.name}</td>
                <td>{eq.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ViewEquipment;

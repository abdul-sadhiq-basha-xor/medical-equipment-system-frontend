import React, { useEffect, useState } from "react";
import { getMyHospitals,addEquipment } from "../../api/hospitalService";

const AddEquipment = () => {
  const [hospitals, setHospitals] = useState([]);
  const [hospitalId, setHospitalId] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getMyHospitals().then((res) => setHospitals(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!hospitalId) {
      setError("Please select a hospital");
      return;
    }

    try {
      await addEquipment(hospitalId, { name, description });
      setMessage("Equipment added successfully");
      setName("");
      setDescription("");
      setHospitalId("");
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to add equipment");
    }
  };

  return (
    <div>
      <h2>Add Equipment</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Hospital</label>
          <br />
          <select
            value={hospitalId}
            onChange={(e) => setHospitalId(e.target.value)}
            required
          >
            <option value="">-- Select Hospital --</option>
            {hospitals.map((h) => (
              <option key={h.id} value={h.id}>
                {h.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Equipment Name</label>
          <br />
          <input
            type="text"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label>Description</label>
          <br />
          <textarea
            value={description}
            required
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button className="btn btn-success" type="submit">Add Equipment</button>
      </form>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default AddEquipment;

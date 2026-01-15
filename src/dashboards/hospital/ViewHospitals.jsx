import React, { useEffect, useState } from "react";
import { getHospitals } from "../../api/hospitalService";

const ViewHospitals = () => {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHospitals()
      .then((res) => {
        setHospitals(res.data); // array of hospitals
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching hospitals", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading hospitals...</p>;

  return (
    <div>
      <h2>All Hospitals</h2>

      {hospitals.length === 0 ? (
        <p>No hospitals available.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Hospital Name</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody>
            {hospitals.map((hospital) => (
              <tr key={hospital.id}>
                <td>{hospital.name}</td>
                <td>{hospital.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ViewHospitals;

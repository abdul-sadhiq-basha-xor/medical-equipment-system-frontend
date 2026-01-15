import React, { useEffect, useState } from "react";
import { getMyHospitals } from "../../api/hospitalService"; // new API function

const MyHospitals = () => {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyHospitals()
    
      .then((res) => {
        setHospitals(res.data); // array of hospitals
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching my hospitals", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading your hospitals...</p>;

  return (
    <div>
    
      <h2>My Hospitals</h2>

      {hospitals.length === 0 ? (
        <p>You have not created any hospitals yet.</p>
        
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

export default MyHospitals;

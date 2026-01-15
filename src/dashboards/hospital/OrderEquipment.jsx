import React, { useEffect, useState } from "react";
import { getMyHospitals, getHospitalEquipment, placeOrder } from "../../api/hospitalService";

const OrderEquipmentPage = () => {
  const [hospitals, setHospitals] = useState([]);
  const [selectedHospitalId, setSelectedHospitalId] = useState("");
  const [equipmentList, setEquipmentList] = useState([]);
  const [selectedEquipmentId, setSelectedEquipmentId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getMyHospitals().then(res => {
      setHospitals(res.data);
      if (res.data.length > 0) setSelectedHospitalId(res.data[0].id);
    });
  }, []);

  useEffect(() => {
    if (!selectedHospitalId) return;
    getHospitalEquipment(selectedHospitalId).then(res => {
      setEquipmentList(res.data);
      if (res.data.length > 0) setSelectedEquipmentId(res.data[0].id);
    });
  }, [selectedHospitalId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedEquipmentId) return;

    const orderData = {
      quantity,
    };

    placeOrder(selectedEquipmentId, orderData)
      .then(() => setMessage("Order placed successfully!"))
      .catch(() => setMessage("Failed to place order"));
  };

  return (
    <div>
      <h2>Order Equipment</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Hospital:</label>
          <select value={selectedHospitalId} onChange={(e) => setSelectedHospitalId(e.target.value)}>
            {hospitals.map(h => (
              <option key={h.id} value={h.id}>{h.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Equipment:</label>
          <select value={selectedEquipmentId} onChange={(e) => setSelectedEquipmentId(e.target.value)}>
            {equipmentList.map(eq => (
              <option key={eq.id} value={eq.id}>{eq.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Quantity:</label>
          <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
        </div>

        <button className="btn btn-success" type="submit">Place Order</button>
      </form>
    </div>
  );
};

export default OrderEquipmentPage;

import { useState } from "react";
import { createHospital } from "../../api/hospitalService";
import { useAuth } from "../../auth/AuthContext";

const CreateHospital = () => {
  const { setHospital } = useAuth();

  const [form, setForm] = useState({
    name: "",
    location: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await createHospital(form);

  
    setHospital(res.data);
    localStorage.setItem("hospital", JSON.stringify(res.data));
  };

  return (
    <div>
      <h2>Create Hospital</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Hospital Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          required
        />

        <button className="btn btn-success" type="submit">Create Hospital</button>
      </form>
    </div>
  );
};

export default CreateHospital;

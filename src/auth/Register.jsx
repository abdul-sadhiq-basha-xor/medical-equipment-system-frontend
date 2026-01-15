import React, { useState } from "react";
import { registerUser } from "../api/authService";

const Register = ({ onRegisterSuccess }) => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "HOSPITAL",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await registerUser(formData);
      setMessage("Registration successful! Please login.");

      //  show message, then switch to login
      setTimeout(() => {
        onRegisterSuccess();
      }, 1000);
    } catch (error) {
      setMessage(error.message || "Registration failed");
    }
  };

  return (
    <div className="auth-card">
      <h2 className="auth-title">Register</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />
        <br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <br />

        <input

          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <br />

        <select name="role" value={formData.role} onChange={handleChange}>
          <option value="HOSPITAL">Hospital</option>
          <option value="TECHNICIAN">Technician</option>
          <option value="SUPPLIER">Supplier</option>
        </select>
        <br />

        <button className="btn btn-primary" type="submit">Register</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default Register;



// import React, { useState } from "react";
// import { registerUser } from "../api/authService";

// const Register = () => {
//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     password: "",
//     role: "HOSPITAL", // default
//   });

//   const [message, setMessage] = useState("");

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage("");
//     try {
//       const data = await registerUser(formData);
//       setMessage("Registration successful! You can now login.");
//       console.log("Register Response:", data);
//       // Optionally redirect to login page
//     } catch (error) {
//       setMessage(error.message || "Registration failed");
//     }
//   };

//   return (
//     <div>
//       <h2>Register</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="username"
//           placeholder="Username"
//           value={formData.username}
//           onChange={handleChange}
//           required
//         />
//         <br />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />
//         <br />
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//         />
//         <br />
//         <select name="role" value={formData.role} onChange={handleChange}>
//           <option value="HOSPITAL">Hospital</option>
//           <option value="TECHNICIAN">Technician</option>
//           <option value="SUPPLIER">Supplier</option>
//         </select>
//         <br />
//         <button type="submit">Register</button>
//       </form>
//       {message && <p>{message}</p>}
//     </div>
//   );
// };

// export default Register;

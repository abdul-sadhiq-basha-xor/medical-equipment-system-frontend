import React, { useState, useEffect } from "react";
import { loginUser } from "../api/authService";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const Login = () => {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { login, isAuthenticated, role } = useAuth();
  
  //  Redirect if already logged in
  useEffect(() => {
    if (isAuthenticated) {
      if (role === "HOSPITAL") navigate("/hospital/dashboard");
      else if (role === "TECHNICIAN") navigate("/technician/dashboard");
      else if (role === "SUPPLIER") navigate("/supplier/dashboard");
    }
  }, [isAuthenticated, role, navigate]);

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const data = await loginUser(credentials);
      login(data);

      if (data.role === "HOSPITAL") navigate("/hospital/dashboard");
      else if (data.role === "TECHNICIAN") navigate("/technician/dashboard");
      else if (data.role === "SUPPLIER") navigate("/supplier/dashboard");

    } catch (error) {
      setMessage(error.message || "Login failed");
    }
  };

  return (
    <div className="auth-card">
      <h2 className="auth-login">Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={credentials.username}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={credentials.password}
          onChange={handleChange}
          required
        />
        <br />
        <button className="btn btn-primary" type="submit">Login</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default Login;

import React, { useState } from "react";
import Login from "./Login";
import Register from "./Register";

const AuthPage = () => {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="auth-container">
      <div>
        {showLogin ? (
          <>
            <Login />
            <p style={{ textAlign: "center", marginTop: "1rem",  color:"grey"}}>
              Don’t have an account?{" "}
              <button
                className="btn btn-success"
                onClick={() => setShowLogin(false)}
              >
                Register
              </button>
            </p>
          </>
        ) : (
          <>
            <Register onRegisterSuccess={() => setShowLogin(true)} />
            <p style={{ textAlign: "center", marginTop: "1rem", color:"grey"}}>
              Already registered?{" "}
              <button
                className="btn btn-success"
                onClick={() => setShowLogin(true)}
              >
                Login
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
 
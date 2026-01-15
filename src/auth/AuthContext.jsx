import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);
  const [username, setUsername] = useState(null);

  // hospital state
  const [hospital, setHospital] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");
    const storedUsername = localStorage.getItem("username");
    const storedHospital = localStorage.getItem("hospital");

    if (storedToken) {
      setToken(storedToken);
      setRole(storedRole);
      setUsername(storedUsername);
    }

    if (storedHospital) {
      setHospital(JSON.parse(storedHospital));
    }
  }, []);

  const login = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);
    localStorage.setItem("username", data.username);

    setToken(data.token);
    setRole(data.role);
    setUsername(data.username);
  };

  const logout = () => {
    localStorage.clear();
    setToken(null);
    setRole(null);
    setUsername(null);
    setHospital(null);
  };

  const isAuthenticated = !!token;
  const hasRole = (requiredRole) => role === requiredRole;

  return (
    <AuthContext.Provider
      value={{
        token,
        role,
        username,
        hospital,        //  exposed
        setHospital,     //  exposed
        isAuthenticated,
        login,
        logout,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);



// import React, { createContext, useContext, useState, useEffect } from "react";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [token, setToken] = useState(null);
//   const [role, setRole] = useState(null);
//   const [username, setUsername] = useState(null);


//   useEffect(() => {
//     const storedToken = localStorage.getItem("token");
//     const storedRole = localStorage.getItem("role");
//     const storedUsername = localStorage.getItem("username");

//     if (storedToken) {
//       setToken(storedToken);
//       setRole(storedRole);
//       setUsername(storedUsername);
//     }
//   }, []);

//   const login = (data) => {
//     localStorage.setItem("token", data.token);
//     localStorage.setItem("role", data.role);
//     localStorage.setItem("username", data.username);

//     setToken(data.token);
//     setRole(data.role);
//     setUsername(data.username);
//   };

//   const logout = () => {
//     localStorage.clear();
//     setToken(null);
//     setRole(null);
//     setUsername(null);
//   };

//   const isAuthenticated = !!token;

//   const hasRole = (requiredRole) => role === requiredRole;

//   return (
//     <AuthContext.Provider
//       value={{
//         token,
//         role,
//         username,
//         isAuthenticated,
//         login,
//         logout,
//         hasRole,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);

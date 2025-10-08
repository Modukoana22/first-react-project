import React, { useState, useEffect } from "react";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import Home from "./components/Home";
import { GlobalStyles } from "./styles/GlobalStyles";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

function App() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  //Load logged-in user from Local storage when app starts
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("currentUser"));
    if (saved) setUser(saved);
  }, []);

  const handleLogin = (userObj) => {
    setUser(userObj);
    localStorage.setItem("currentUser", JSON.stringify(userObj));
    navigate("/home");
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
    navigate("/signin"); // send back to sign-in
  };

  const handleUpdateUser = (updatedData) => {
    setUser((prevUser) => {
      const newUser = { ...prevUser, ...updatedData };
      // Update current user in localStorage
      localStorage.setItem("currentUser", JSON.stringify(newUser));
      // Also update in users array in localStorage
      const users = JSON.parse(localStorage.getItem("users")) || [];
      const updatedUsers = users.map((u) =>
        u.email === prevUser.email ? { ...u, ...updatedData } : u
      );
      localStorage.setItem("users", JSON.stringify(updatedUsers));
      return newUser;
    });
  };

  return (
    <>
      <GlobalStyles />
      <Routes>
        <Route
          path="/"
          element={<Navigate to={user ? "/home" : "/signin"} replace />}
        />
        <Route
          path="/signin"
          element={
            user ? (
              <Navigate to="/home" replace />
            ) : (
              <SignIn handleLogin={handleLogin} />
            )
          }
        />
        <Route
          path="/signup"
          element={user ? <Navigate to="/home" replace /> : <SignUp />}
        />
        <Route
          path="/home"
          element={
            user ? (
              <Home
                user={user}
                handleLogout={handleLogout}
                handleUpdateUser={handleUpdateUser}
              />
            ) : (
              <Navigate to="/signin" replace />
            )
          }
        />
        <Route
          path="/profile"
          element={
            user ? (
              <div>Profile Page (we will build this next)</div>
            ) : (
              <Navigate to="/signin" replace />
            )
          }
        />
        <Route path="*" element={<h2>404: Page Not Found</h2>} />
      </Routes>
    </>
  );
}

export default App;

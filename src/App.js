import React, { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import Home from "./components/Home";
import { GlobalStyles } from "./styles/GlobalStyles";
import { UserContext } from "./context/UserContext";

function App() {
  const { user } = useContext(UserContext);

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
          element={user ? <Navigate to="/home" replace /> : <SignIn />}
        />
        <Route
          path="/signup"
          element={user ? <Navigate to="/home" replace /> : <SignUp />}
        />
        <Route
          path="/home"
          element={user ? <Home /> : <Navigate to="/signin" replace />}
        />
        <Route
          path="/profile"
          element={
            user ? <div>Profile Page</div> : <Navigate to="/signin" replace />
          }
        />
        <Route path="*" element={<h2>404: Page Not Found</h2>} />
      </Routes>
    </>
  );
}

export default App;

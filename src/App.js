import React, { useState } from "react";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import Home from "./components/Home";
import { GlobalStyles } from "./styles/GlobalStyles";

function App() {
  const [isSignIn, setIsSignIn] = useState(true);
  const [page, setPage] = useState("auth");
  const [user, setUser] = useState("");

  const toggleForm = () => setIsSignIn(!isSignIn);

  const handleLogin = (user) => {
    setUser(user);
    setPage("home");
  };

  const handleLogout = () => {
    setUser(null);
    setPage("auth"); // send back to sign-in
  };

  const goToProfile = () => setPage("profile");

  return (
    <>
      <GlobalStyles />
      <div>
        {page === "auth" &&
          (isSignIn ? (
            <SignIn toggleForm={toggleForm} handleLogin={handleLogin} />
          ) : (
            <SignUp toggleForm={toggleForm} />
          ))}

        {page === "home" && <Home user={user} handleLogout={handleLogout} />}

        {page === "home" && <Home user={user} goToProfile={goToProfile} />}
        {page === "profile" && (
          <div>Profile Page (we will build this next)</div>
        )}
      </div>
    </>
  );
}

export default App;

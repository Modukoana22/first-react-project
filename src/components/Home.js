import React, { useState } from "react";
import {
  HomeContainer,
  Navbar,
  Logo,
  ProfileIcon,
  ProfilePopup,
  PopupItem,
} from "../styles/HomeStyle";

function Home({ user, handleLogout }) {
  const [showPopup, setShowPopup] = useState(false);

  if (!user) {
    return <h2 style={{ color: "white" }}>No user logged in</h2>;
  }

  // Get initials if no profile picture
  const getInitials = (name, email) => {
    if (name) {
      return name.slice(0, 2).toUpperCase();
    }
    return email ? email.slice(0, 2).toUpperCase() : "U"; // fallback
  };

  return (
    <HomeContainer>
      <Navbar>
        <Logo>MyApp</Logo>
        <ProfileIcon onClick={() => setShowPopup(!showPopup)}>
          {getInitials(user.username, user.email)}
        </ProfileIcon>
        {showPopup && (
          <ProfilePopup>
            <p>
              <strong>{user.username}</strong>
            </p>
            <p>{user.email}</p>
            <PopupItem>Edit Profile</PopupItem>
            <PopupItem onClick={handleLogout}>Logout</PopupItem>
          </ProfilePopup>
        )}
      </Navbar>
      <h1>Welcome, {user.username} </h1>
    </HomeContainer>
  );
}

export default Home;

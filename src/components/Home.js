import React, { useState } from "react";
import {
  HomeContainer,
  Navbar,
  Logo,
  ProfileIcon,
  ProfilePopup,
  UserInfo,
  Separator,
  PopupItem,
} from "../styles/HomeStyle";

function Home({ user, handleLogout, handleUpdateUser }) {
  const [showPopup, setShowPopup] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editedUser, setEditedUser] = useState({
    username: user ? user.username : "",
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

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

  // Handle field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedUser((prev) => ({ ...prev, [name]: value }));
  };

  // Handle save
  const handleSave = () => {
    if (editedUser.oldPassword.trim() === "") {
      alert("Please enter your old password.");
      return;
    }
    if (editedUser.newPassword !== editedUser.confirmPassword) {
      alert("New password and confirmation do not match!");
      return;
    }

    handleUpdateUser({
      username: editedUser.username,
      password: editedUser.newPassword,
    });

    setEditMode(false);
    setEditedUser({
      username: user.username,
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setShowPopup(false);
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
            {!editMode ? (
              <>
                <UserInfo>
                  <p>
                    <strong>{user.username}</strong>
                  </p>
                  <p>{user.email}</p>
                </UserInfo>
                <Separator />
                <PopupItem onClick={() => setEditMode(true)}>
                  Edit Profile
                </PopupItem>
                <PopupItem onClick={handleLogout}>Logout</PopupItem>
              </>
            ) : (
              <>
                <h4>Edit Profile</h4>
                <input
                  type="text"
                  name="username"
                  placeholder="Username"
                  value={editedUser.username}
                  onChange={handleChange}
                />
                <input
                  type="password"
                  name="oldPassword"
                  placeholder="Enter Old Password"
                  value={editedUser.oldPassword}
                  onChange={handleChange}
                />
                <input
                  type="password"
                  name="newPassword"
                  placeholder="Enter New Password"
                  value={editedUser.newPassword}
                  onChange={handleChange}
                />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm New Password"
                  value={editedUser.confirmPassword}
                  onChange={handleChange}
                />
                <PopupItem onClick={handleSave}>Save</PopupItem>
                <PopupItem onClick={() => setEditMode(false)}>Cancel</PopupItem>
              </>
            )}
          </ProfilePopup>
        )}
      </Navbar>

      <h1>Welcome, {user.username} </h1>
    </HomeContainer>
  );
}

export default Home;

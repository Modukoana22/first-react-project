import React, { useContext, useState, useEffect } from "react";
import { UserContext } from "../context/UserContext";
import api from "../api/axiosClient";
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

function Home() {
  const { user, token, handleLogout } = useContext(UserContext);
  const [showPopup, setShowPopup] = useState(false);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch all users from API
  useEffect(() => {
    if (!token) return;

    const fetchUsers = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await api.get("/user/findAll", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.data && response.data.Data) {
          setUsers(response.data.Data); // assumes API returns users in Data field
        } else {
          setError("No users found.");
        }
      } catch (err) {
        console.error("Failed to fetch users:", err);
        setError("Failed to fetch users. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [token]);

  // Get initials if no profile picture
  const getInitials = (name, email) => {
    if (name) return name.slice(0, 2).toUpperCase();
    if (email) return email.slice(0, 2).toUpperCase();
    return "U";
  };

  if (!user) return <h2 style={{ color: "white" }}>No user logged in</h2>;

  return (
    <HomeContainer>
      <Navbar>
        <Logo>MyApp</Logo>
        <ProfileIcon onClick={() => setShowPopup(!showPopup)}>
          {getInitials(user.username, user.email)}
        </ProfileIcon>

        {showPopup && (
          <ProfilePopup>
            <UserInfo>
              <p>
                <strong>{user.username}</strong>
              </p>
              <p>{user.email}</p>
            </UserInfo>
            <Separator />
            <PopupItem onClick={handleLogout}>Logout</PopupItem>
          </ProfilePopup>
        )}
      </Navbar>

      <h1>Welcome, {user.username || "User"}</h1>

      <h2>All Users</h2>
      {loading && <p>Loading users...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {users.map((u) => (
          <li key={u.id || u.userId}>
            {u.username || u.name || "Unknown"} - {u.email || "No email"}
          </li>
        ))}
      </ul>
    </HomeContainer>
  );
}

export default Home;

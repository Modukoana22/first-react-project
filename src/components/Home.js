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
  SearchInput,
  UsersTable,
  PaginationWrapper,
  PageButton,
} from "../styles/HomeStyle";

function Home() {
  const { user, token, handleLogout } = useContext(UserContext);
  const [showPopup, setShowPopup] = useState(false);
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchDate, setSearchDate] = useState("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5;

  // Fetch all users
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
          setUsers(response.data.Data);
          setFilteredUsers(response.data.Data);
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

  // Filter by creation date
  useEffect(() => {
    if (!searchDate) {
      setFilteredUsers(users);
      return;
    }

    const filtered = users.filter((u) =>
      new Date(u.dateCreated).toISOString().slice(0, 10).includes(searchDate)
    );

    setFilteredUsers(filtered);
    setCurrentPage(1); // reset to first page
  }, [searchDate, users]);

  // Get initials for profile icon
  const getInitials = (name, surname) => {
    if (name && surname) return (name[0] + surname[0]).toUpperCase();
    return "U";
  };

  // Pagination calculations
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  if (!user) return <h2 style={{ color: "white" }}>No user logged in</h2>;

  return (
    <HomeContainer>
      <Navbar>
        <Logo>MyApp</Logo>
        <ProfileIcon onClick={() => setShowPopup(!showPopup)}>
          {getInitials(user.name, user.surname)}
        </ProfileIcon>

        {showPopup && (
          <ProfilePopup>
            <UserInfo>
              <p>
                <strong>{user.fullName}</strong>
              </p>
              <p>{user.email}</p>
            </UserInfo>
            <Separator />
            <PopupItem onClick={handleLogout}>Logout</PopupItem>
          </ProfilePopup>
        )}
      </Navbar>

      <h1>Hello, {user.fullName}!</h1>

      <SearchInput
        type="date"
        value={searchDate}
        onChange={(e) => setSearchDate(e.target.value)}
      />

      <h2>All Users</h2>
      {loading && <p>Loading users...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <UsersTable>
        <thead>
          <tr>
            <th>Name</th>
            <th>Surname</th>
            <th>Email</th>
            <th>Role</th>
            <th>Date Created</th>
          </tr>
        </thead>
        <tbody>
          {currentUsers.map((u) => (
            <tr key={u.id}>
              <td>{u.name.charAt(0).toUpperCase() + u.name.slice(1)}</td>
              <td>{u.surname.charAt(0).toUpperCase() + u.surname.slice(1)}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{new Date(u.dateCreated).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </UsersTable>

      {/* Pagination */}
      {totalPages > 1 && (
        <PaginationWrapper>
          {Array.from({ length: totalPages }, (_, index) => (
            <PageButton
              key={index}
              active={currentPage === index + 1}
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </PageButton>
          ))}
        </PaginationWrapper>
      )}
    </HomeContainer>
  );
}

export default Home;

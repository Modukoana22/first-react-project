import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AuthContainer,
  AuthCard,
  Title,
  Input,
  Button,
  ToggleLink,
} from "../styles/AuthStyles";

function SignIn({ toggleForm, handleLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (user) => user.username === username && user.password === password
    );

    if (user) {
      handleLogin(user);
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <AuthContainer>
      <AuthCard>
        <Title>Welcome Back</Title>
        <form onSubmit={handleSubmit}>
          <Input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <Input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p style={{ color: "red" }}>{error}</p>}
          <Button type="submit">Sign In</Button>
        </form>
        <ToggleLink>
          Don’t have an account?{" "}
          <span onClick={() => navigate("/signup")}>Sign Up</span>
        </ToggleLink>
      </AuthCard>
    </AuthContainer>
  );
}

export default SignIn;

import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import api from "../api/axiosClient";
import { UserContext } from "../context/UserContext";
import {
  AuthContainer,
  AuthCard,
  Title,
  Input,
  Button,
  ToggleLink,
} from "../styles/AuthStyles";

function SignIn() {
  const { handleLogin } = useContext(UserContext);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: async (credentials) => {
      const response = await api.post("/user/login-user", {
        EmailAddress: credentials.email,
        Password: credentials.password,
      });
      return response.data;
    },
    onSuccess: (data) => {
      if (data.Success && data.Data) {
        const userInfo = data.Data;

        const userData = {
          id: userInfo.id,
          name: userInfo.name || "",
          surname: userInfo.surname || "",
          email: userInfo.EmailAddress || "",
          username: userInfo.username || userInfo.EmailAddress || "",
          role: userInfo.role || "",
          fullName: `${userInfo.name || ""} ${userInfo.surname || ""}`.trim(),
        };

        handleLogin(userData, userInfo.Token);

        // Redirect to home after context updates
        setTimeout(() => navigate("/home"), 100);
      } else {
        setError(data.Message || "Login failed. Please check credentials.");
      }
    },
    onError: (err) => {
      console.error("Login failed:", err);
      setError("Invalid email or password. Please try again.");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    loginMutation.mutate(formData);
  };

  return (
    <AuthContainer>
      <AuthCard>
        <Title>Welcome Back</Title>
        <form onSubmit={handleSubmit}>
          <Input
            type="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
            autoComplete="email"
          />
          <Input
            type="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            required
            autoComplete="current-password"
          />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <Button type="submit" disabled={loginMutation.isPending}>
            {loginMutation.isPending ? "Signing in..." : "Sign In"}
          </Button>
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

// src/styles/SignInStyles.js
import styled from "styled-components";

export const AuthContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: var(--color-bg);
`;

export const AuthCard = styled.div`
  background: #1e1e1e;
  padding: 2rem;
  border-radius: 12px;
  width: 350px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.6);
  text-align: center;
`;

export const Title = styled.h2`
  color: var(--color-primary);
  margin-bottom: 1.5rem;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px;
  margin-bottom: 1rem;
  border-radius: 8px;
  border: 1px solid #333;
  background: #121212;
  color: var(--color-text);
  transition: 0.3s;

  &:focus {
    outline: none;
    border: 1px solid var(--color-primary);
    background: #181818;
  }
`;

export const Button = styled.button`
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  background: var(--color-primary);
  color: var(--color-text);
  font-weight: bold;
  transition: 0.3s;

  &:hover {
    background: #b0060f;
  }
`;

export const ToggleLink = styled.p`
  margin-top: 1rem;
  color: var(--color-muted);

  span {
    color: var(--color-primary);
    cursor: pointer;
    font-weight: bold;

    &:hover {
      text-decoration: underline;
    }
  }
`;

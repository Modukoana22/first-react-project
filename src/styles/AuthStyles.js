import styled from "styled-components";

// Container for centering auth cards
export const AuthContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #121212; /* charcoal black */
`;

// The main card wrapper
export const AuthCard = styled.div`
  background: #1e1e1e;
  border: 1px solid #e63946; /* red */
  border-radius: 12px;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.6);
  padding: 2rem;
  width: 380px;
  text-align: center;
  color: #ffffff;
`;

// Titles
export const Title = styled.h2`
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
  color: #e63946;
  font-weight: bold;
`;

// Inputs
export const Input = styled.input`
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border-radius: 8px;
  border: 1px solid #555;
  background: #2c2c2c;
  color: #fff;
  font-size: 1rem;

  &:focus {
    border-color: #e63946;
    outline: none;
  }
`;

// Buttons
export const Button = styled.button`
  width: 100%;
  padding: 12px;
  margin-top: 15px;
  border-radius: 8px;
  border: none;
  background: #e63946;
  color: #fff;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: #ff4d5a;
  }
`;

// Toggle text between sign-in / sign-up
export const ToggleLink = styled.p`
  margin-top: 1rem;
  font-size: 0.9rem;
  color: #aaa;

  span {
    color: #e63946;
    font-weight: bold;
    cursor: pointer;

    &:hover {
      text-decoration: underline;
    }
  }
`;

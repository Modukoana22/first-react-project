import styled, { keyframes } from "styled-components";

export const HomeContainer = styled.div`
  background: #1e1e1e;
  min-height: 100vh;
  color: white;
`;

export const Navbar = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 1rem 2rem;
  background: #060000ff;
`;

export const Logo = styled.h2`
  color: #e63946;
`;

export const ProfileIcon = styled.div`
  background: #e63946;
  color: white;
  border-radius: 50%;
  width: 45px;
  height: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  cursor: pointer;
`;

const slideDown = keyframes`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const ProfilePopup = styled.div`
  position: absolute;
  right: 2rem;
  top: 70px;
  background: #2b2b2b;
  border: 1px solid #e63946;
  border-radius: 10px;
  padding: 1rem;
  width: 220px;
  animation: ${slideDown} 0.3s ease forwards;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.5);
  text-align: left;
`;

export const PopupItem = styled.p`
  margin: 0.5rem 0;
  cursor: pointer;
  color: #fff;

  &:hover {
    color: #e63946;
  }
`;

export const UserInfo = styled.div`
  text-align: center;
  margin-bottom: 0.5rem;

  h4 {
    margin: 0;
    color: #fff;
  }

  p {
    margin: 0;
    font-size: 0.9rem;
    color: #aaa;
  }
`;

export const Separator = styled.hr`
  border: none;
  border-top: 1px solid #444;
  margin: 0.75rem 0;
`;

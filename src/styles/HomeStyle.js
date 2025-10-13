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

export const ContentWrapper = styled.div`
  padding: 2rem;
`;

export const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 1rem;
  span {
    color: #e63946;
  }
`;

export const SearchInput = styled.input`
  padding: 0.5rem 1rem;
  margin-bottom: 1.5rem;
  border-radius: 8px;
  border: none;
  outline: none;
  font-size: 1rem;
  background: #2b2b2b;
  color: white;
  border: 1px solid #444;
`;

// ------------------- Table Styles -------------------

export const UsersTable = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 5px; /* adds space between rows for a card-like feel */
  margin-bottom: 1rem;
  font-size: 1rem;

  th,
  td {
    padding: 0.85rem 1.2rem;
    text-align: left;
  }

  th {
    background: #2b2b2b;
    color: #e63946;
    font-weight: 700;
    font-size: 1.05rem;
  }

  td {
    background: #1e1e1e;
    color: #fff;
    border-radius: 5px;
  }

  tr td:first-child {
    border-top-left-radius: 5px;
    border-bottom-left-radius: 5px;
  }

  tr td:last-child {
    border-top-right-radius: 5px;
    border-bottom-right-radius: 5px;
  }

  tr:nth-child(even) td {
    background: #2b2b2b;
  }

  tr:hover td {
    background: #444;
    transition: background 0.3s ease;
  }
`;

// Pagination buttons
export const PaginationWrapper = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
`;

export const PageButton = styled.button`
  padding: 6px 12px;
  background: ${(props) => (props.active ? "#e63946" : "#2b2b2b")};
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.95rem;

  &:hover {
    background: #e63946;
    transition: background 0.3s ease;
  }
`;

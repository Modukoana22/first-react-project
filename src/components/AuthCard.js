import styled from "styled-components";

const CardWrapper = styled.div`
  background: #1e1e1e;
  border: 1px solid #e63946;
  border-radius: 12px;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.5);
  padding: 2rem;
  max-width: 400px;
  margin: 5rem auto;
  text-align: center;
  color: #ffffff;
`;
function Card({ children }) {
  return <CardWrapper>{children}</CardWrapper>;
}

export default Card;

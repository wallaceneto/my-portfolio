import styled from "styled-components";

const Container = styled.div`
  display: flex;
  align-items: center;
  justify-self: flex-start;
  gap: 20px;
  margin-bottom: 24px;

  .icon {
    font-size: 30px;
    color: ${props => props.theme.colors.text};
  }

  p {
    font-size: 20px;
    color: ${props => props.theme.colors.text};
    font-weight: bold;
    text-decoration-line: underline;
  }
`;

export { Container }
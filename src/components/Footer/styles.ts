import styled from "styled-components";

const Container = styled.div`
  background-color: ${props => props.theme.colors.primaryBg};
  padding-block: 40px;
  border-radius: 160px 160px 0 0;

  p {
    color: ${props => props.theme.colors.text};
    text-align: center;
    font-size: 15px;
  }
`;


export { Container }
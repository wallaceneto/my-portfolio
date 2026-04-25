import styled from "styled-components";

const Container = styled.div`
  background-color: ${props => props.theme.colors.primaryBg};
  padding-inline: 40px;
  padding-top: 50px;
  padding-bottom: 70px;
  border-radius: 0 0 160px 160px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  position: relative;
`;

const Logo = styled.div`
  img {
    height: 80px;
  }

  .flutter {
    height: 60px;
  }
`;

export { Container, Logo }

import styled from "styled-components";

const Viewport = styled.div`
  overflow: hidden;
  background-color: ${props => props.theme.colors.primaryBg};
  margin-top: -150px;
  padding-top: 220px;
  padding-bottom: 70px;
  border-radius: 0 0 60px 60px;

  @media only screen and (min-width: 768px) {
    border-radius: 0 0 160px 160px;
  }
`;

const Container = styled.div`
  display: flex;
  backface-visibility: hidden;
`;

const Logo = styled.div`
  flex: 0 0 20%;
  min-width: 0;
  justify-content: center;
  align-items: center;

  @media only screen and (max-width: 768px) {
    flex: 0 0 auto;
    margin-right: 32px;
  }

  img {
    height: 70px;
  }

  .flutter {
    height: 50px;
  }
`;

export { Viewport, Container, Logo }

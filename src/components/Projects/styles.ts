import styled from "styled-components";

const Container = styled.div` 
  padding-inline: 25px;
  padding-top: 50px;
  padding-bottom: 120px;
`;

const Title = styled.h1`
  color: ${props => props.theme.colors.text};
  font-weight: bold;
  text-align: center;
  font-size: 30px;
`;

const Divider = styled.div`
  background-color: ${props => props.theme.colors.divider};
  height: 3px;
  margin-block: 30px;
  border-radius: 20px;
`;

const ProjectCardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(450px, 1fr));
`;

const ProjectCard = styled.div`
  height: 420px; 
  width: 420px;
  background-color: ${props => props.theme.colors.divider};
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 50px;
  justify-self: center;

  p {
    font-size: 32px;
  }
`;

export { Container, Title, Divider, ProjectCardContainer, ProjectCard }
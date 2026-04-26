import * as Styled from './styles';
import ProjectCard from '../ProjectCard';

import AllProjects from '../../mocks/AllProjects.json';

export default function Projects() {
  return (
    <Styled.Container>
      <Styled.Title>Meus projetos</Styled.Title>

      <Styled.Divider />

      <Styled.ProjectCardContainer>
        {AllProjects.map((item) =>
          <ProjectCard
            project={item}
          />
        )}
      </Styled.ProjectCardContainer>
    </Styled.Container>
  )
}

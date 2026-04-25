import * as Styled from './styles';

import AllProjects from '../../mocks/AllProjects.json';

export default function Projects() {
  return (
    <Styled.Container>
      <Styled.Title>Meus projetos</Styled.Title>

      <Styled.Divider />

      <Styled.ProjectCardContainer>
        {AllProjects.map((item) =>
          <Styled.ProjectCard key={item.id}>
            <p>{item.name}</p>
          </Styled.ProjectCard>
        )}
      </Styled.ProjectCardContainer>
    </Styled.Container>
  )
}

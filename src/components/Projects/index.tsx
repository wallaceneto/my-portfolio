import * as Styled from './styles';
import ProjectCard from '../ProjectCard';

import AllProjects from '../../mocks/AllProjects.json';
import type { ProjectsProps } from './types';

export default function Projects({ handleOpenModal }: ProjectsProps) {
  return (
    <Styled.Container>
      <Styled.Title>Meus projetos</Styled.Title>

      <Styled.Divider />

      <Styled.ProjectCardContainer>
        {AllProjects.map((item) =>
          <ProjectCard
            key={item.id}
            project={item}
            handleOpenModal={handleOpenModal}
          />
        )}
      </Styled.ProjectCardContainer>
    </Styled.Container>
  )
}

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import * as Styled from './styles';
import type { ProjectCardProps } from './types';

export default function ProjectCard({ project, handleOpenModal }: ProjectCardProps) {
  return (
    <Styled.Container $color={project.color} onClick={() => handleOpenModal(project)}>
      <Styled.Browser>
        <Styled.Tabs>
          <div className='tab'>
            <p>{project.name}</p>
          </div>
          <div className='inactiveTab'>
            <p>{project.platform === 'web' ? "Website" : "Aplicativo mobile"}</p>
          </div>
        </Styled.Tabs>

        <p className='close'>_ ◻ X</p>
      </Styled.Browser>

      <Styled.ImagesContainer>
        <Styled.Cover src={`${project.imagesDirectory}cover.png`} alt={'banner do projeto ' + project.name} />
      </Styled.ImagesContainer>

      <Styled.Content>
        <Styled.TextContainer>
          <Styled.Title $color={project.color}>
            {project.name}
          </Styled.Title>

          <Styled.Text>
            {project.sumary}
          </Styled.Text>
        </Styled.TextContainer>

        <Styled.Link>
          <p>Ver mais</p>
          <FontAwesomeIcon icon={faChevronRight} className='icon' />
        </Styled.Link>
      </Styled.Content>
    </Styled.Container>
  )
}

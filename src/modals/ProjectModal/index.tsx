import LinkButton from '../../components/LinkButton';
import * as Styled from './styles';
import type { ProjectModalProps } from './types';

export default function ProjectModal({ project }: ProjectModalProps) {
  return (
    <Styled.Container>
      <Styled.ImagesContainer></Styled.ImagesContainer>

      <Styled.TitleContainer>
        <h1>{project.name}</h1>
        <Styled.Dot />
        <p>{project.platform === 'web' ? "Website" : "Aplicativo mobile"}</p>
      </Styled.TitleContainer>

      <Styled.TagsContainer>
        {project.tags.map((item, index) =>
          <Styled.Tag key={index}>
            <p>{item}</p>
          </Styled.Tag>
        )}
      </Styled.TagsContainer>

      <Styled.DescriptionContainer>
        <h1>Descrição:</h1>
        <p>{project.description}</p>
      </Styled.DescriptionContainer>

      {project.repository &&
        <LinkButton link={project.repository} type='repository' />
      }

      {project.site &&
        <LinkButton link={project.site} type='site' />
      }
      
      {project.playstore &&
        <LinkButton link={project.playstore} type='playstore' />
      }
    </Styled.Container>
  )
}

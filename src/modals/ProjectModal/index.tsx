import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import LinkButton from '../../components/LinkButton';
import * as Styled from './styles';
import type { ProjectModalProps } from './types';
import { faClose } from '@fortawesome/free-solid-svg-icons';
import ImagesGallery from '../../components/ImagesGallery';

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <Styled.Overlay>
      <Styled.Container>
        <Styled.TitleContainer>
          <h1>{project.platform === 'web' ? '💻 ' : '📱 '}{project.name}</h1>
          <Styled.Dot />
          <p>{project.platform === 'web' ? "Website" : "Aplicativo mobile"}</p>

          <Styled.CloseButton onClick={onClose}>
            <FontAwesomeIcon icon={faClose} className='iconButton' />
          </Styled.CloseButton>
        </Styled.TitleContainer>

        <Styled.TagsContainer>
          {project.tags.map((item, index) =>
            <Styled.Tag key={index}>
              <p>{item}</p>
            </Styled.Tag>
          )}
        </Styled.TagsContainer>

        <ImagesGallery path={project.imagesDirectory} galleryLength={project.images} />

        <Styled.DescriptionContainer>
          <h1>Descrição:</h1>
          <p>{project.description}</p>
        </Styled.DescriptionContainer>

        {project.repository && <LinkButton link={project.repository} type='repository' />}
        {project.site && <LinkButton link={project.site} type='site' />}
        {project.playstore && <LinkButton link={project.playstore} type='playstore' />}

      </Styled.Container>
    </Styled.Overlay>
  )
}

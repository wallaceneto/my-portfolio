import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faGooglePlay } from '@fortawesome/free-brands-svg-icons';
import { faGlobe, faQuestion } from '@fortawesome/free-solid-svg-icons';
import * as Styled from './styles';
import type { LinkButtonProps } from './types';

export default function LinkButton({ link, type }: LinkButtonProps) {

  const getText = () => {
    switch (type) {
      case "repository":
        return "Conferir repositório";
      case "site":
        return "Visitar site";
      case "playstore":
        return "Ver na Play Store";
      default:
        return "Opção não encontrada";
    }
  }

  const getIcon = () => {
    switch (type) {
      case "repository":
        return faGithub;
      case "site":
        return faGlobe;
      case "playstore":
        return faGooglePlay;
      default:
        return faQuestion;
    }
  }

  return (
    <a href={link} target='_blank'>
      <Styled.Container>
        <FontAwesomeIcon icon={getIcon()} className="icon" />
        <p>{getText()}</p>
      </Styled.Container>
    </a>
  )
}

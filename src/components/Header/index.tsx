import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub } from '@fortawesome/free-brands-svg-icons/faGithub'
import { faLinkedin } from '@fortawesome/free-brands-svg-icons/faLinkedin'
import { faEnvelope } from '@fortawesome/free-regular-svg-icons'
import { faCircleHalfStroke } from '@fortawesome/free-solid-svg-icons'
import * as Styled from './styles'
import type { HeaderProps } from './types'

export default function Header({ isDark, setIsDark }: HeaderProps) {
  return (
    <Styled.Container>
      <Styled.ThemeButton onClick={() => setIsDark(!isDark)}>
        <FontAwesomeIcon icon={faCircleHalfStroke} className="iconButton" />
      </Styled.ThemeButton>

      <Styled.Profile>
        <Styled.ProfileLabel>
          <p>Front-end web & mobile  💻</p>
        </Styled.ProfileLabel>
        <Styled.ProfilePic>
          <img src='profile.png' />
        </Styled.ProfilePic>
      </Styled.Profile>

      <Styled.Title>
        Wallace Neto
      </Styled.Title>
      <Styled.Line />
      <Styled.Text>
        Desenvolvendo interfaces com foco em <br /> experiência do usuário
      </Styled.Text>

      <Styled.IconContainer>
        <a href='https://github.com/wallaceneto' target='_blank'>
          <FontAwesomeIcon icon={faGithub} className="iconButton" />
        </a>
        <a href='https://www.linkedin.com/in/wallace-neto-550b42161/' target='_blank'>
          <FontAwesomeIcon icon={faLinkedin} className="iconButton" />
        </a>
        <a href='mailto:wallace.neto@outlook.com' target='_blank'>
          <FontAwesomeIcon icon={faEnvelope} className="iconButton" />
        </a>
      </Styled.IconContainer>
    </Styled.Container>
  )
}


import * as Styled from './styles';
import type { TechCarouselProps } from './types';

import reactLogo from '../../assets/react.png';
import typescriptLogo from '../../assets/typescript.png';
import htmlLogo from '../../assets/html.png';
import cssLogo from '../../assets/css.png';
import flutterLogo from '../../assets/flutter.png';
import flutterDarkLogo from '../../assets/flutter-dark.png';

export default function TechCarousel({ isDark }: TechCarouselProps) {
  return (
    <Styled.Container>
      <Styled.Logo>
        <img src={reactLogo} alt='logo react' />
      </Styled.Logo>
      <Styled.Logo>
        <img src={typescriptLogo} alt='logo typescript' />
      </Styled.Logo>
      <Styled.Logo>
        <img src={htmlLogo} alt='logo html 5' />
      </Styled.Logo>
      <Styled.Logo>
        <img src={cssLogo} alt='logo css 3' />
      </Styled.Logo>
      <Styled.Logo>
        <img
          src={isDark ? flutterDarkLogo : flutterLogo}
          className='flutter'
          alt='logo flutter'
        />
      </Styled.Logo>
    </Styled.Container>
  )
}

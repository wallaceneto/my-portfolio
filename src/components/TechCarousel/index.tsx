import * as Styled from './styles';

import reactLogo from '../../assets/react.png';
import flutterLogo from '../../assets/flutter.png';
import typescriptLogo from '../../assets/typescript.png';
import htmlLogo from '../../assets/html.png';
import cssLogo from '../../assets/css.png';

export default function TechCarousel() {
  return (
    <Styled.Container>
      <Styled.Logo>
        <img src={reactLogo} alt='logo react'/>
      </Styled.Logo>
      <Styled.Logo>
        <img src={typescriptLogo} alt='logo typescript'/>
      </Styled.Logo>
      <Styled.Logo>
        <img src={htmlLogo} alt='logo html 5'/>
      </Styled.Logo>
      <Styled.Logo>
        <img src={cssLogo} alt='logo css 3'/>
      </Styled.Logo>
      <Styled.Logo>
        <img src={flutterLogo} className='flutter' alt='logo flutter'/>
      </Styled.Logo>
    </Styled.Container>
  )
}

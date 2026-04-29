import useEmblaCarousel from 'embla-carousel-react';
import AutoScroll from 'embla-carousel-auto-scroll';
import * as Styled from './styles';
import type { TechCarouselProps } from './types';

import reactLogo from '../../assets/react.png';
import typescriptLogo from '../../assets/typescript.png';
import html5Logo from '../../assets/html.png';
import css3Logo from '../../assets/css.png';
import flutterLogo from '../../assets/flutter.png';
import flutterDarkLogo from '../../assets/flutter-dark.png';

const logos = [
  { name: 'react', img: reactLogo },
  { name: 'typescript', img: typescriptLogo },
  { name: 'html5', img: html5Logo },
  { name: 'css3', img: css3Logo },
  { name: 'flutter', img: flutterLogo, imgDark: flutterDarkLogo },
];

export default function TechCarousel({ isDark }: TechCarouselProps) {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    AutoScroll({
      speed: 1,
      stopOnInteraction: false,
    })
  ]);

  return (
    <Styled.Viewport ref={emblaRef}>
      <Styled.Container>
        {logos.map((item) =>
          <Styled.Logo key={item.name}>
            <img
              src={isDark && item.imgDark ? item.imgDark : item.img}
              alt={`logo ${item.name}`}
              className={item.name}
            />
          </Styled.Logo>
        )}
      </Styled.Container>
    </Styled.Viewport>
  )
}

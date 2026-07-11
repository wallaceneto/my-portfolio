import useEmblaCarousel from 'embla-carousel-react';
import * as Styled from './styles';
import type { ImagesGalleryProps } from './types';

export default function ImagesGallery({ path, galleryLength }: ImagesGalleryProps) {
  const [emblaRef] = useEmblaCarousel({ loop: false });

  const gallery = Array.from(
    { length: galleryLength },
    (_, index) => `${path}Screenshot-${index}.png`
  );

  return (
    <Styled.Viewport ref={emblaRef}>
      <Styled.Container>
        {gallery.map((image, index) =>
          <Styled.CarouselSlide>
            <Styled.Image key={index} src={image} />
          </Styled.CarouselSlide>
        )}
      </Styled.Container>
    </Styled.Viewport>
  )
}

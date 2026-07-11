import styled from "styled-components";

const Viewport = styled.div`
  background-color: ${props => props.theme.colors.primaryBg};
  overflow: hidden;
`;

const Container = styled.div`
  display: flex;
  backface-visibility: hidden;
  will-change: transform;
`;

const CarouselSlide = styled.div`
  flex: 0 0 auto;
  min-width: 0;
  padding-right: 32px; 
`;

const Image = styled.img`
  display: block;
  height: 280px;
  width: auto;
  border-radius: 8px;
`;

export { Viewport, Container, CarouselSlide, Image }
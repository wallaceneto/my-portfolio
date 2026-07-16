import styled from 'styled-components';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  overflow-y: auto;
  padding: 16px;
`;

const Container = styled.div`
  position: relative;
  background-color: ${props => props.theme.colors.primaryBg};
  border-radius: 16px;
  width: 100%;
  max-width: 980px;
  max-height: 90vh;
  overflow-y: auto;
  padding-inline: 20px;
  padding-block: 24px;
  box-sizing: border-box;
  margin: auto 0;

  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }

  @media (min-width: 480px) {
    border-radius: 20px;
    padding-inline: 32px;
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 24px;
  right: 12px;
  cursor: pointer;
  border: 0;
  background-color: transparent;
  z-index: 1;

  .iconButton {
    font-size: 24px;
    color: ${props => props.theme.colors.text};
  }

  @media (min-width: 480px) {
    right: 16px;

    .iconButton {
      font-size: 30px;
    }
  }
`;

const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;
  padding-right: 28px;

  h1 {
    font-size: 22px;
    color: ${props => props.theme.colors.text};
  }

  p {
    font-size: 16px;
    color: ${props => props.theme.colors.text};
  }

  @media (min-width: 480px) {
    margin-top: 32px;

    h1 {
      font-size: 32px;
    }

    p {
      font-size: 20px;
    }
  }
`;

const Dot = styled.div`
  background-color: ${props => props.theme.colors.text};
  height: 8px;
  width: 8px;
  border-radius: 80px;
  flex-shrink: 0;
`;

const TagsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
  margin-bottom: 20px;
`;

const Tag = styled.div`
  background-color: ${props => props.theme.colors.accentColor};
  padding-inline: 14px;
  padding-block: 4px;
  border-radius: 5px;
  display: flex;
  align-items: center;

  p {
    color: #FFF;
    font-size: 14px;
  }

  @media (min-width: 480px) {
    padding-inline: 20px;
    padding-block: 5px;

    p {
      font-size: 16px;
    }
  }
`;

const DescriptionContainer = styled.div`
  margin-top: 28px;
  margin-bottom: 16px;

  h1 {
    font-size: 22px;
    color: ${props => props.theme.colors.text};
    margin-bottom: 14px;
  }

  p {
    font-size: 16px;
    line-height: 1.5;
    color: ${props => props.theme.colors.text};
    text-align: left;
  }

  @media (min-width: 480px) {
    margin-top: 40px;
    margin-bottom: 24px;

    h1 {
      font-size: 32px;
      margin-bottom: 20px;
    }

    p {
      font-size: 20px;
      text-align: justify;
    }
  }
`;

export {
  Overlay,
  Container,
  CloseButton,
  TitleContainer,
  Dot,
  TagsContainer,
  Tag,
  DescriptionContainer
}
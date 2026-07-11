import styled from "styled-components";

const Container = styled.div`
  position: relative;
  background-color: ${props => props.theme.colors.primaryBg};
  border-radius: 20px;
  width: 90%;
  padding-inline: 32px;
`;

const CloseButton = styled.button`
  position: absolute;
  right: 16px;
  cursor: pointer;
  border: 0px; 
  background-color: ${props => props.theme.colors.primaryBg};
  
  .iconButton {
    font-size: 30px;
    color: ${props => props.theme.colors.text};
  }
`;

const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 32px;

  h1 {
    font-size: 32px;
    color: ${props => props.theme.colors.text}
  }
  
  p {
    font-size: 20px;
    color: ${props => props.theme.colors.text}
  }
`;

const Dot = styled.div`
  background-color: ${props => props.theme.colors.text};
  height: 8px; 
  width: 8px;
  border-radius: 80px;
`;

const TagsContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 8px;
  margin-bottom: 24px;
`;

const Tag = styled.div`
  background-color: ${props => props.theme.colors.accentColor};
  padding-inline: 20px;
  padding-block : 5px;
  border-radius: 5px; 
  display: flex;
  align-items: center;  

  p {
    color: #FFF;
  }
`;

const DescriptionContainer = styled.div`
  margin-top: 40px;
  margin-bottom: 24px;

  h1 {
    font-size: 32px;
    color: ${props => props.theme.colors.text};
    margin-bottom: 20px;
  }

  p {
    font-size: 20px;
    color: ${props => props.theme.colors.text};
    text-align: justify;
  }
`;

export {
  Container,
  CloseButton,
  TitleContainer,
  Dot,
  TagsContainer,
  Tag,
  DescriptionContainer
}
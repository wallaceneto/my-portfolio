import styled from "styled-components";

const Container = styled.div`
  background-color: ${props => props.theme.colors.primaryBg};
  justify-self: center;
  padding-block: 50px;
  padding-inline: 70px;
  border-radius: 20px;
  margin-block: 50px;
  margin-inline: 200px;
`;

const ImagesContainer = styled.div`
  height: 250px;
`;

const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-block: 20px;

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
`;

const Tag = styled.div`
  background-color: ${props => props.theme.colors.accentColor};
  padding-inline: 20px;
  padding-block : 5px;
  border-radius: 5px; 

  p {
    color: #FFF;
  }
`;

const DescriptionContainer = styled.div`
  margin-block: 50px;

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
  ImagesContainer,
  TitleContainer,
  Dot,
  TagsContainer,
  Tag,
  DescriptionContainer
}
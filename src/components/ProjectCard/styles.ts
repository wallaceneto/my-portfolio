import styled from "styled-components";

const Container = styled.div<{ $color?: string }>`
  display: flex;
  flex-direction: column;
  width: 320px;
  background-color: ${props => props.theme.colors.primaryBg};
  margin-bottom: 50px;
  justify-self: center;
  border: 5px solid;
  border-radius: 10px;
  border-color: ${props => props.theme.colors.divider};
  cursor: pointer;

  @media only screen and (min-width: 768px) {
    width: 440px;
  }
`;

const Browser = styled.div`
  right: 0px;
  padding-top: 5px;
  background-color: ${props => props.theme.colors.divider};
  display: flex;
  justify-content: space-between;

  p {
    font-size: 14px;
    color: #000;
  };

  .close {
    font-weight: bold;
    margin-right: 10px;
  };
`;

const Tabs = styled.div`
  display: flex;

  .tab {
    background-color: #FFF;
    padding-block: 5px;
    padding-inline: 10px;
    border-radius: 5px 5px 0 0;
  };

  .inactiveTab {
    background-color: #ffffff80;
    padding-block: 5px;
    padding-inline: 15px;
    border-radius: 5px 5px 0 0;
    margin-left: -5px;
  };
`;

const ImagesContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Cover = styled.img`
  height: 150px;

  @media only screen and (min-width: 768px) {
    height: 250px;
  }
`;

const Content = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: space-between;
`;

const TextContainer = styled.div`
  padding: 20px;
`;

const Title = styled.h1<{ $color?: string }>`
  color: ${props => props.theme.colors.text};
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 10px;
`;

const Text = styled.p`
  color: ${props => props.theme.colors.text};
  font-size: 16px;
  text-align: justify;
`;

const Link = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-inline: 25px;
  margin-bottom: 20px;
  gap: 5px;

  p {
    color: ${props => props.theme.colors.text};
    font-size: 15px;
    font-weight: 700;
    text-decoration-line: underline;
  };

  .icon {
    color: ${props => props.theme.colors.text};
  }
`;

export { Container, Title, Text, Browser, Tabs, ImagesContainer, Cover, Content, TextContainer, Link }

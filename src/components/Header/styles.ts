import styled from "styled-components";

const Container = styled.div`
  background-color: ${props => props.theme.colors.secondaryBg};
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 60px;
  padding-bottom: 60px;
  border-radius: 0 0 60px 60px;
  position: relative;
  z-index: 0;

  @media only screen and (min-width: 768px) {
    border-radius: 0 0 160px 160px;
  }
`;

const Profile = styled.div`
  margin-bottom: 30px;
`;

const ThemeButton = styled.button`
  position: absolute;
  left: 32px;
  cursor: pointer;
  border: 0px; 
  background-color: ${props => props.theme.colors.secondaryBg};
  
  .iconButton {
    font-size: 30px;
    color: ${props => props.theme.colors.text};
  }
`;

const ProfilePic = styled.div`
  width: 150px;
  height: 150px;
  background-color: #FFF;
  border-radius: 288px;
  display: flex;
  justify-content: center;
  align-items: center;

  img {
    width: 140px;
    height: 140px;
  }
`;

const ProfileLabel = styled.div`
  position: absolute;
  background-color: #FFF;
  border-radius: 80px;
  padding-block: 5px;
  padding-inline: 10px;
  margin-left: 105px;

  p {
    font-size: 12px;

    @media only screen and (min-width: 768px) {
      font-size: 15px;
    }
  }
`;

const Title = styled.h1`
  color: ${props => props.theme.colors.text};
  font-size: 30px;
  font-weight: 700;
`;

const Line = styled.span`
  background-color: ${props => props.theme.colors.text};
  height: 2px;
  width: 20px;
  border-radius: 80px;
  margin-block: 20px;
`;

const Text = styled.p`
  color: ${props => props.theme.colors.text};
  font-size: 18px;
  font-weight: 400;
  text-align: center;
`;

const IconContainer = styled.div`
  margin-top: 30px;
  display: flex;  
  gap: 8px;
  align-items: center;
  cursor: pointer;

  .iconButton {
    font-size: 35px;
    color: ${props => props.theme.colors.text};
  }
`;


export { Container, ThemeButton, Profile, ProfilePic, ProfileLabel, Title, Text, Line, IconContainer }

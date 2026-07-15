import { useState } from 'react'
import { ThemeProvider } from 'styled-components'
import Modal from '@mui/material/Modal';
import { Analytics } from '@vercel/analytics/react';
import './App.css'
import Header from './components/Header'
import { darkTheme, lightTheme } from './themes/theme.ts';
import TechCarousel from './components/TechCarousel';
import Projects from './components/Projects';
import Footer from './components/Footer';
import ProjectModal from './modals/ProjectModal/index.tsx';
import type { ProjectType } from './types/ProjectType.ts';

function App() {
  const [isDark, setIsDark] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [currentProject, setCurrentProject] = useState<ProjectType | undefined>();

  const handleOpenModal = (project: ProjectType) => {
    setCurrentProject(project);
    setOpenModal(true);
  }

  const handleCloseModal = () => {
    setCurrentProject(undefined);
    setOpenModal(false);
  }

  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      <div className='App' data-theme={isDark ? 'dark' : 'light'}>
        {currentProject &&
          <Modal
            open={openModal}
            onClose={() => setOpenModal(false)}
            className='ModalBg'
          >
            <ProjectModal project={currentProject} onClose={handleCloseModal} />
          </Modal>
        }

        <Header isDark={isDark} setIsDark={setIsDark} />
        <TechCarousel isDark={isDark} />
        <Projects handleOpenModal={handleOpenModal} />
        <Footer />
        <Analytics />
      </div>
    </ThemeProvider>
  )
}

export default App

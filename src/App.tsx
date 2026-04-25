import { useState } from 'react'
import { ThemeProvider } from 'styled-components'
import './App.css'
import Header from './components/Header'
import { darkTheme, lightTheme } from './themes/theme.ts';
import TechCarousel from './components/TechCarousel/index.tsx';
import Projects from './components/Projects/index.tsx';
import Footer from './components/Footer/index.tsx';

function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      <div className='App' data-theme={isDark ? 'dark' : 'light'}>
        <Header isDark={isDark} setIsDark={setIsDark} />
        <TechCarousel isDark={isDark} />
        <Projects />
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App

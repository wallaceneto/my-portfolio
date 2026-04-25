import { useState } from 'react'
import { ThemeProvider } from 'styled-components'
import './App.css'
import Header from './components/Header'
import { darkTheme, lightTheme } from './themes/theme.ts';
import TechCarousel from './components/TechCarousel/index.tsx';

function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      <div className='App' data-theme={isDark ? 'dark' : 'light'}>
        <Header isDark={isDark} setIsDark={setIsDark} />
        <TechCarousel />
      </div>
    </ThemeProvider>
  )
}

export default App

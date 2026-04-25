import { useState } from 'react'
import { ThemeProvider } from 'styled-components'
import './App.css'
import Header from './components/Header'
import { darkTheme, lightTheme } from './themes/theme.ts';

function App() {
  const [isDark, setIsDark] = useState(false);

  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      <div className='App' data-theme={isDark ? 'dark' : 'light'}>
        <Header isDark={isDark} setIsDark={setIsDark} />
      </div>
    </ThemeProvider>
  )
}

export default App

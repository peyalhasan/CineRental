import { useState } from 'react'
import './App.css'

import { MovieContext, ThemeContext , } from './Context'
import Page from './Components/Page';


function App() {
  const [cartData, setCartData] = useState([]);
  const [darkMode, setDarkMode] = useState(true)
  return (
    <>
    <ThemeContext.Provider value={{darkMode, setDarkMode}} >
    <MovieContext.Provider value={{cartData, setCartData}}>
      <Page />
    </MovieContext.Provider>
     </ThemeContext.Provider>
    </>
  )
}

export default App

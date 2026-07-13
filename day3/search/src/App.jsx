import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Search from './components/Search.jsx'
import Product_table from './components/Product_table.jsx'  
function App() {
  
  return (
    <>
    <Search />
    <Product_table/>    
    </>
  )
}

export default App

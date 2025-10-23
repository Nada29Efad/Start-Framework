import { Children, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import About from './Components/About/About'
import Home from './Components/Home/Home'
import Portfolio from './Components/Portfolio/Portfolio'
import Contact from './Components/Contact/Contact'
import Navbar from './Navbar/Navbar'
import Footer from './Footer/Footer'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import  Layout  from './Components/Layout/layout'


let x = createBrowserRouter([
    {path: '', element: <Layout/>, children:([
    { index: true, element: <Home/> },
    { path: 'about', element: <About/> },
    { path: 'portfolio', element: <Portfolio/> },
    { path: 'contact', element: <Contact/> }

  ])}
])



function App() {
  return (
    <>
      <RouterProvider router={x}></RouterProvider>
    </>
  )
}

export default App

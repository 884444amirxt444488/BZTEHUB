import { useEffect, useState } from 'react'
import './App.css'
import Footer from './Footer'
import Header from './Header'
import { Route, Routes } from 'react-router-dom'
import MainBody from './mainBody'
import SignupAndLogin from './Auth/SignupAndLogin'
import Ostads from './responsibilities/Profesures'
import AboutUs from './Details/AboutUs'
import Tecs from './Details/Tecs'
import CallUs from './Details/CallUs'
import Profile from './Auth/Profile'
import MainCurriculmn from './Auth/MainCurriculumn'
import Books from './Details/Books'
import Maps from './Details/Maps'
import ScrollTOTopOfSite from './Details/ScrollToTop'
import SecurityCap from './SecurityPage'


function App() {


  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme)
  }, [theme])


  return (
    <>
      <Header theme={theme} setTheme={setTheme} />

      <ScrollTOTopOfSite />

      <Routes>
        <Route path='/' element={<MainBody />} /> 
        <Route path='/call_us' element={<CallUs />} /> 
        <Route path='/tecs' element={<Tecs />} /> 
        <Route path='/about us' element={<AboutUs />} /> 
        <Route path='/teachers' element={<Ostads />} /> 
        <Route path='/books' element={<Books />} /> 
        <Route path='/maps' element={<Maps />} /> 
        <Route path='/Auth' element={<SignupAndLogin />} /> 
        <Route element={<SecurityCap />}>
          <Route path='/my-program' element={<MainCurriculmn />} /> 
          <Route path='/profile' element={<Profile />} />
        </Route>
      </Routes>
      <Footer />
    </>
  )

}

export default App

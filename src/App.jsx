import { useState } from 'react'
import './App.css'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import GradeEvaluation from './pages/GradeEvaluation'
import PasswordChecker from './pages/PasswordChecker'
import ElectricityBill from './pages/ElectricityBill'
import AttendanceChecker from './pages/AttendanceChecker'

function App() {
  const [activePage, setActivePage] = useState("home")

  function changePage(page) {
    setActivePage(page)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <Navbar
        activePage={activePage}
        setActivePage={changePage}
      />

      {activePage === "home" && (
        <Home setActivePage={changePage} />
      )}

      {activePage === "activity1" && <Login />}
      {activePage === "activity2" && <GradeEvaluation />}
      {activePage === "activity3" && <PasswordChecker />}
      {activePage === "activity4" && <ElectricityBill />}
      {activePage === "activity5" && <AttendanceChecker />}
    </>
  )
}

export default App
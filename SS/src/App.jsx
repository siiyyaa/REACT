import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Greeting from './Greeting'
import Student from './components/Student'

function App() {
  

  return (
    <>
      <h1>Student Information</h1>
      <Student name={"Rahul Sharma"} course={"Computer Science"} Marks={85} />
      <Student name={"Anita Verma"} course={"Information Technology"} Marks={92} />
      <Student name={"Roshan Gupta"} course={"Electronics"} Marks={78} />
    </>
  )
}

export default App

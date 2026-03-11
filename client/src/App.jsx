import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Form from './pages/Form'
import Contact from './pages/Contact'
import Home from './pages/Home'
import About from './pages/About'
import Login from './pages/Login'
import Layout from './components/Layout'

function App() {
  return (
    <div className=''>
      <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="form" element={<Form />} />
          <Route path="contact" element={<Contact />} />
          <Route path="about" element={<About />} />
          <Route path="login" element={<Login />} />
        </Route>
      </Routes>
    </Router>
    </div>
  )
}


export default App



/*
import { useState } from "react";

const App = () => {
  const [visibility, setVisibility] = useState(false);

  const toggleVisibility = () => setVisibility(prev => !prev);

  const students = ["AB", "Lammy", "Tobes"];

  return (
    <div className="flex flex-col place-items-center h-screen max-h-screen place-content-center bg-[#333] text-white">
      <div className="flex flex-col place-items-center border-4 border-dashed border-white w-5/6 p-6 gap-5">
        <h1 className="text-green-300 text-4xl">Welcome to React Course!</h1>
        <div>
          <p>List of students</p>
          <button onClick={toggleVisibility}>Click me</button>
          <p>Visibility Status: {visibility ? "true" : "false"}</p>
          {visibility && (
            <ul>
              {students.map((student) => (
                <li key={student} className="">
                  {student}
                </li>
              ))}
            </ul>
          )}
        </div>
        
      </div>

    </div>
  );
}

export default App;
*/ 
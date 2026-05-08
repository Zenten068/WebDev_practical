import React from 'react';
import {Link, Routes, Route} from 'react-router-dom'
import Home from './Component/Home'
import About from './Component/About'
import Contact from './Component/Contact'
import Form from './Component/Form'


export default function App() {
  return (
    <div>
      <h1>set -3</h1>

      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/About' element={<About />}/>
        <Route path='/Contact' element={<Contact />}/>
        <Route path='/Form' element={<Form />}/>
      </Routes>

    </div>
  )
}


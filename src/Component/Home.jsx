import React from 'react'
import About from './About'
import Contact from './Contact'
import Form from './Form'
import {Link} from 'react-router-dom'

export default function Home() {
  return (
    <div>
        <h1>Home Page</h1>
       <Link to="/About" >About</Link><br/>
       <Link to="/Contact" >Contact</Link><br/>
       <Link to="/Form" >Form</Link>

    </div>
  )
}

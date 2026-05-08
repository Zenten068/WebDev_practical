import {React, useState} from 'react'


export default function Form() {
    const [name, setName] = useState('')
    const handleName = (e)=>{
        setName(e.target.value)
    }

  return (
    <div>
        <h1>Form Handling</h1>
        <input
        type='text'
        placeholder='Enter your name..'
        value={name}
        onChange={handleName}></input>

        <h2>Your Name is </h2>
        <p>{name}</p>
      
    </div>
  )
}

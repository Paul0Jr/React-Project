import { use, useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './style.css'

function Home() {

  const Users = [
    {
      id: '01011010',
      name: 'Paulo',
      age: 22,
      email: 'teste.teste@gmail.com'
    }
  ]

  return (
    <div className='container'>
      <form>
        <h1>Sign User</h1>
        <input name="name" type='text' />
        <br />
        <input name="age" type='number' />
        <br />
        <input name="email" type='email' />
        <br />
        <input name="password" type='password' />
        <br />
        <button type="button">SignIn User</button>
      </form>

      {Users.map((user) => (
        <div key={user.id}>
          <div>
            <p>Name: {user.name}</p>
            <p>Age: {user.age}</p>
            <p>Email: {user.email}</p>
          </div>
          <button>
            <img src="" />
          </button>

        </div>
      ))}

    </div>

  )
}

export default Home 
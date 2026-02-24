import { use, useState } from 'react'
import './style.css'
import Trash from '/src/assets/trash.svg'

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
        <input placeholder="Name" name="name" type='text' />
        <input placeholder="Age" name="age" type='number' />
        <input placeholder="Email" name="email" type='email' />
        <input placeholder="Password" name="password" type='password' />
        <button type="button">SIGN IN</button>
      </form>

      {Users.map((user) => (
        <div key={user.id} className='card'>
          <div>
            <p>Name: <span>{user.name}</span></p>
            <p>Age: <span>{user.age}</span></p>
            <p>Email: <span>{user.email}</span></p>
          </div>
          <button>
            <img src={Trash} />
          </button>

        </div>
      ))}

    </div>

  )
}

export default Home 
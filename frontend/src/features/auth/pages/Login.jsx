import React, { useState } from 'react'
import '../form.scss'
import { Link, useNavigate } from 'react-router'
import { Useauth } from "../hooks/useauth";

const Login = () => {
  let {  loading, handlelogin } = Useauth()
  let navigate = useNavigate()
  const [username, setusername] = useState('')
  const [password, setpassword] = useState('')
  let submithandler = async (e) => {
    e.preventDefault()
    try {
      await handlelogin(username, password)
      navigate('/')
      console.log('logging in successfully')
    } catch (err) {
      console.log('login failed', err)
    }
    
    setpassword('')
    setusername('')

  }
  if (loading) {
    return <h1>loading...</h1>
  }
  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="logo">LOGIN</h1>

        <form onSubmit={submithandler}>
          <input 
          required
            value={username}
            onChange={(e) => {
              setusername(e.target.value)
            }}
            type="text"
            placeholder="Phone number, username, or email"
          />

          <input
            value={password}
            onChange={(e) => {
              setpassword(e.target.value)
            }}
            type="password"
            placeholder="Password"
          />

          <button type="submit">Log in</button>
          <div className="signup-box">
        <p>
          Don’t have an account? <Link to={'/register'} className='link'>Sign up</Link>
        </p>
      </div>
        </form>

      </div>

      
    </div>
  )
}

export default Login

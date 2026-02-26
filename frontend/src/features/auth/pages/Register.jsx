import React, { useState } from 'react'
import '../form.scss'
import { Link, useNavigate } from 'react-router'
import { Useauth } from '../hooks/useauth'
const Register = () => {
  let navigate = useNavigate()


    let {loading, handleregister } = Useauth()

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submithandler = async (e) => {
    e.preventDefault()
    console.log(username, email, password)



    try {
        await handleregister(username,email,password)
        navigate('/')

    }
    catch(err){
        throw err
        
    }
  }
if (loading) {
    return <h1>loading...</h1>
  }
  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="logo">REGISTER</h1>

        <form onSubmit={submithandler}>
          <input
            type="text"
         required
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Sign up</button>
          <div className="signup-box">
        <p>
          Already have an account?{' '}
          <Link to={'/login'} className="link">
            Log in
          </Link>
        </p>
      </div>
        </form>
      </div>

      
    </div>
  )
}

export default Register
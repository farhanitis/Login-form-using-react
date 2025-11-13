import React from 'react'
import './LoginForm.css';
import { LuUserRound } from "react-icons/lu";
import { MdLockOpen } from "react-icons/md";

export const LoginForm = () => {
  return (
    <div className="wrapper">
      <form action="">
        <h1>Welcome</h1>
        <div className="input-box">
          <input type="text" placeholder='Username' required/>
          <LuUserRound className='icon'/>
        </div>
        <div className="input-box">
          <input type="password" placeholder='Password' required/>
          <MdLockOpen className='icon'/>
        </div>
        <div className="remember-forgot">
          <label><input type="checkbox" />Remember me</label>
          <a href="#">Forgot password</a>
        </div>
        <button type='submit'>Login</button>
        <div className="register-link">
          <p>Don't have an account?<a href="#">Register here</a></p>
        </div>
      </form>
    </div>
  )
}

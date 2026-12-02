import React from 'react'
import PageLayout from './PageLayout'
import './LoginPage.css'

// what the page needs 
// - login in form (email, password, submit, button, login with google, forget password, words for register new account)

const LoginPage = () => {
  return (
    <PageLayout>
    <div className="login-page">
      <h1 className='login-title'>Login Page</h1>
      <div className="login-form">
        <form className="login-form" action="/dashboard" method= "post">
          <div className= "login-form-group">
              <label htmlfor="email">EMAIL</label>
              <input type = "email" id="email" name="email" placeholder="Enter Your Email" required />
          </div>
          <div className="login-form-group">
              <label htmlfor="password">PASSWORD</label>
              <input type = "password" id="password" name="password" placeholder="Enter Your Password" required />
          </div>
          <button type="submit" classNamme = "signup-button">Login</button>
        </form>
        <div className="login-options">
          <button type="button" className= "login-google"> Login with Google</button>
          <a href="/forgot-password" className="login-forgot">Forgot Password?</a>
          <p className="login-register">Don't have an account? <a href="/register">Register</a></p>
        </div>
      </div>
    </div>
    </PageLayout>
  )
}

export default LoginPage

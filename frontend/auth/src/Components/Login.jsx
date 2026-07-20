import React from 'react'
import GoogleLoginButton from './GoogleLoginButton'

const Login = () => {
  return (
     <div className="page">
      <div className="card">
        <div className="left">
          <p className="tag">✨ Get Started</p>
          <h1>Let's Build Something Amazing</h1>
          <p className="subtitle">
            Fill in your details to create your account and start your journey.
          </p>
        </div>

        <form className="form">
          <h2>Create Account</h2>

          <div className="input-box">
            <input type="text" placeholder="Full Name" />
          </div>

          <div className="input-box">
            <input type="email" placeholder="Email Address" />
          </div>

          <div className="input-box">
            <input type="password" placeholder="Password" />
          </div>

          <div className="input-box">
            <textarea rows="4" placeholder="Tell us about yourself"></textarea>
          </div>

          <button>Create Account</button>
           {/* <h1>Google Authentication</h1> */}
            <GoogleLoginButton />
        </form>
      </div>
    </div>
  )
}

export default Login
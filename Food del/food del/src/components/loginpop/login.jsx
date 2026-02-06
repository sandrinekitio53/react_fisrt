import { useState } from 'react'
import './login.css'

const Login = ({setShowLogin}) => {
    const [currentState,setCurrentState] = useState("Login")
  return (
    <div className='logincontainer'>
      <form  className="logincont">
        <div className="login-title">
            <h2>{currentState}</h2>
            <div onClick={() =>setShowLogin(false) } className="logicon"><i class="bi bi-x-circle-fill"></i></div>
        </div>
        <div className="login-inputs">
            {currentState === 'Login' ? <></> :  
                <label htmlFor="fname" id='fname'> Your name <br />
                    <input type="text"   required />
                </label>
                
            }
            <label htmlFor="email">Your email</label>
            <input type="email" required />
            <label htmlFor="password">password</label>
            <input type="password" required />
        </div>
        <button>{currentState==="Sign Up" ? "Create account" : "Login" }</button>
        <div className="login-cond">
            <input type="checkbox" required />
            <p>I agree to the Terms of Use and Privacy Policy</p>
        </div>
        {currentState ==='Login'?
            <p>Create a New Account ? <span onClick={() => setCurrentState("Sign Up")}>Click here</span></p>:
            <p>Already have an account ? <span onClick={() => setCurrentState('Login')}>Login here</span></p>
        }
      </form>
    </div>
  )
}

export default Login

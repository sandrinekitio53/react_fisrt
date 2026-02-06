import React from 'react'
import './signup.css';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react'
import axios from 'axios';
import Validation from './loginval';

const Login = () => {
    const [values, setValues] = useState({
        // name : '',
        email: '',
         password:''// the values or data to be added in ur database based on the input info
    })
    const handleInput = (event) => {
        setValues(prev => ({...prev, [event.target.name]:[event.target.value]}))
    }
    const navigate = useNavigate();
    const [error , setErrors] = useState({})
    const handleSubmit = (event) => {
        event.preventDefault();
        setErrors(Validation(values));
        if(error.email ==="" && error.password === ""){
         axios.post('http://localhost:8081/login', values)
         .then(res => {
          if(res.data === "Success"){
            navigate('/owner');
          }
          else{
            alert("No Recordes found");
          }
         })       
            
         .catch(err => console.log(err))
        } 
        // axios.post('http://localhost:8081/signup', values)
        // .then(res => console.log ("Registered successfully!!"))
        // .catch(err => console.log(err));
    }
  return (
    <div>
      <div className="container">
        <form action="#"  onSubmit={handleSubmit}>
            <h2>Sign in</h2>
            <div className="l1">
                <label htmlFor="email">email address</label>
                <input type="email" name='email' id='email'  onChange={handleInput}/>
                {error.email && <span className='error'>{error.email}</span>} 
            </div>
            <div className="l1">
                <label htmlFor="password">password</label>
                <input type="password" name='password' id='password'  onChange={handleInput} required/>
                {error.password && <span className='error'>{error.password}</span>} 
            </div>
            <button className="login">login</button>
            <p> You are to agree to our terms and policies</p>
            {/* to link the login btn to the Signup component page */}
            <Link to="/signup" className='aBtn'>Create account</Link> 
        </form>
      </div>
    </div>
  )
}

export default Login

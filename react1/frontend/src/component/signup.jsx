
import './signup.css';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Validation from './signupval';
import axios from 'axios';

const Signup = () => {
   const [values, setValues] = useState({

        firstName: '',
        lastName: '',
        email: '',
         password:''// the values or data to be added in ur database based on the input info
    })
    
    const navigate = useNavigate();

    const handleInput = (event) => {
        setValues(prev => ({...prev, [event.target.name]:[event.target.value]}))
    }
    const [error , setErrors] = useState({})
    const handleSubmit = (event) => {
        event.preventDefault();
        setErrors(Validation(values));
        if(error.firstName === "" && error.lastName === "" && error.email ==="" && error.password === ""){
         axios.post('http://localhost:8081/signup', values)
         .then(res => {
            console.log(res);
            alert("user registered succesfully");
            // setValues({ firstName: '',  lastName: '', email: '',  password: ''})
            navigate('/');
         })
         .catch(err => console.log(err))
        }  
        }
  
  return (
    <div className='container'>
        <div className="con">
            <h2>Sign-up</h2>
            <form onSubmit={handleSubmit} >
                 <div className="l1">
                    <label htmlFor="firstName"><strong>firstName</strong></label>
                    <input type="text" id='firstName' name='firstName' onChange={handleInput}  />
                    {error.firstName && <span className='error'>{error.firstName}</span>} 
                 </div>
                 <div className="l1">
                    <label htmlFor="lastName"><strong>lastName</strong></label>
                    <input type="text" id='lastName' name='lastName' onChange={handleInput}  />
                    {error.lastName && <span className='error'>{error.lastName}</span>} 
                 </div>
                 <div className="l1">
                    <label htmlFor="email"><strong>email address</strong></label>
                    <input type="email" id='email' name='email' onChange={handleInput} />
                     {error.email && <span className='error'>{error.email}</span>} 
                 </div>
                 <div className="l1">
                    <label htmlFor="password"><strong>password</strong></label>
                    <input type="password" id='password' name='password' onChange={handleInput} required/>
                     {error.password && <span className='error'>{error.password}</span>} 
                 </div>
                 <button type="submit" className='signbtn'>Sign up</button>
                
                 <p>You agree to all the terms and policies</p>
                 <Link to="/" className='aBtn'>login</Link> 
            </form>
        </div>
      
    </div>
  )
}

export default Signup

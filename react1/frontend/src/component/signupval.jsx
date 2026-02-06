import React from 'react'
import './loginval.css';


function Validation(values) {
    // alert("")
    let error= []
    const email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    // const password_pattern = /^(?=."\d)(?=."[a-z])(?=."[A-Z])[a-zA-Z0-9]{8,}$/

    if(values.firstName === "") {
        error.firstName = "Name shouldnot be empty";
    }
    else{
        error.firstName = ""
    }

    if(values.email === "") {
        error.email = "Email shouldnot be empty";
    }
    else if(!email_pattern.test(values.email)){
        error.email = "email didnt match";
    }else{
        error.email = ""
    }
    
    if(values.password === "") {
        error.password = "password shouldnot be empty";
    }
    else{
        error.password = ""
    }

    // if(values.password === ""){
    //     error.password = "password shouldnot be empty";
    // }
    // // else if(!password_pattern.test(values.password)) {
    // //     error.password = "password didn't match";
    // // } 
    // else{
    //     error.password = "";
    // }
  return error;
}

export default Validation;

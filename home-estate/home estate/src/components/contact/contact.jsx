import { toast } from 'react-toastify';
import './contact.css'
import React from 'react';

const Contact = () => {

     const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "5abc644c-d781-4866-b352-44d004213c8f");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("Form Sunmitted Successfully");
    } else {
      console.log("Error", data);
      toast.error(data.message);
      setResult("");
    }
  };

  return (
    <div className='concont' id='contact'>
       <div className="testhead">
            <h1> contact <span>with us</span></h1>
            <p>Real Stories from Those who found their Dream Home with Us</p>
            <form onSubmit={onSubmit} className='formcon'>
                <div className="fcon">
                    <div className="finfo">
                        <label htmlFor="name1">Your name</label>
                        <input type="text" id='name1' required />
                    </div>
                    <div className="finfo">
                        <label htmlFor="email1">email address</label>
                        <input type="email" id='email1'  required />
                    </div>
                </div>
                <div className="fcon1">
                    <label htmlFor="message">message</label>
                    <textarea name="message" id='message' required></textarea>
                </div>
                <button className="send">{result ? result : "send message" }</button>
            </form>
        </div>
    </div>
  )
}

export default Contact

import './navbar.css'
import { Link } from 'react-router-dom';
import logo1 from '../../assets/h1.jpg'
import { icons } from '../../assets/assets';
import { useEffect, useState } from 'react';


const Navbar = () => {

    const [showMenu,setShowMenu] = useState(false)

    // to prevent the webpage from scrolling at each time 
    useEffect(() =>{
      if(showMenu){
        document.body.style.overflow = 'hidden'
      }else{
        document.body.style.overflow = 'auto'
      }
    return() => {
      document.body.style.overflow = 'auto'
      
    }

    },[showMenu])

  return (
   <div className="navcon">
     <div className='navcontainer'>
       <div className="logo">
        <img src={logo1} alt="" />
        <p>ScreamH</p>
       </div>
       <nav>
         <ul className="navbar">
            <li><a href="#header">Home</a></li>
            <li><a href="#about">about us</a></li>
            <li><a href="#project">projects</a> </li>
            <li> <a href="#testimonies">testimonial</a></li>
       </ul>
       </nav>
       <button className="sign">sign Up</button>
       <img onClick={() => setShowMenu(true)} className='menu' src={icons.menu} alt="" />

       
    </div>
     {/* mobile menu */}
    <div className={`menucon ${ showMenu ?  "fixed" : "hidden" }`}>
        <div className="crosscont">
             <img onClick={() => setShowMenu(false)} className="cross1 " src={icons.cross} alt="" />
        </div>
        <ul className='menul'>
             <li><a onClick={() => setShowMenu(false)} href="#header">Home</a></li>
            <li><a onClick={() => setShowMenu(false)} href="#about">about us</a></li>
            <li><a onClick={() => setShowMenu(false)} href="#project">projects</a> </li>
            <li> <a onClick={() => setShowMenu(false)} href="#testimonies">testimonial</a></li>
        </ul>
       </div>
   </div>
  )
}

export default Navbar

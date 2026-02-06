import { useContext, useState } from 'react';
import './navbar.css'
import { Link } from 'react-router-dom'
import { StoreContext } from '../../context/context';


const Navbar = ({setShowLogin}) => {
   const [menu,setMenu] = useState ("home");
   const {getTotalCartAmount} = useContext(StoreContext)

    return(
      <div className="hcontainer">
         <Link to='/'><div className="logo">NUZREt</div> </Link>
         <ul className="navbar">
            <Link to='/' onClick={()=>setMenu("home")} className={menu==="home "?" active":""}>home</Link>
            <a href='#Econtainer' onClick={()=>setMenu("menu")} className={menu==="menu "?" active":""}>menu</a>
            <a href='#appdownload' onClick={()=>setMenu("mobile")} className={menu==="mobile "?"active":""}>mobile-app</a>
            <a href='#footer' onClick={()=>setMenu("contact")} className={menu==="contact "?"active":""}>contact us</a>
         </ul>
         <div className="licons">
               <i class="bi bi-search"></i>
               <div className="basdot">
                  <Link to ='/cart'><i class="bi bi-basket2-fill"></i> </Link> 
                  <div className={getTotalCartAmount()===0 ? "" : "dot"}></div>
               </div>
               <button onClick={() =>setShowLogin(true)} className="signin">signup</button>
         </div>
      </div>
    );
}

 export default Navbar
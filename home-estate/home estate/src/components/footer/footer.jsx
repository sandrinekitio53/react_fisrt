import { assets } from '../../assets/assets'
import './footer.css'

const Footer = () => {
  return (
    <div className='footcont' id='footer'>
      <div className="footercont">
        <div className="foot1">
          <div className='flog'>
             <img src={assets.logo2} alt="" />
             <h2>ScreamH</h2>
          </div>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore praesentium ut numquam tempore cum, quo, sequi adipisci dignissimos accusamus, porro maiores rerum repellat? Totam in aspernatur itaque harum error aut.</p>
        </div>
        <div className="foot2">
            <h2>Company</h2>
          <ul className="footbar">
            <li><a href="#header">Home</a></li>
            <li><a href="#about">about us</a></li>
            <li><a href="#contact">contact us</a> </li>
            <li><a href="#testimonies">privacy policy</a></li>
         </ul>
        </div>
        <div className="foot3">
          <h2>Subscribe to our Newsletter</h2>
          <p>The latest news,articles and resources,sent to your inbox weekly.</p>
          <div className="footinp">
            <input type="email" placeholder='Enter your Email' className="finp" />
            <button className="subscribe">Subscribe</button>
          </div>
        </div>
      </div>
      {/* <hr /> */}
      <div className="copyr">
        Copyright 205 @ Jennz . All Right Reserved.
      </div>
    </div>
  )
}

export default Footer

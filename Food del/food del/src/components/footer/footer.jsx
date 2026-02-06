import './footer.css'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
       <div className="footer-content">
        <div className="footer1">
            <h2>NUZRESt</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis molestiae assumenda eum recusandae iste sint atque explicabo ut, reiciendis, dolorum eaque ipsum ad aperiam repudiandae aspernatur modi rem molestias quisquam!</p>
            <div className="fsocial-icons">
                <i class="bi bi-facebook"></i>
                <i class="bi bi-linkedin"></i>
                <i class="bi bi-tiktok"></i>
            </div>
        </div>
        <div className="footer2">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About us </li>
                <li> Delivery</li>
                <li>Privacy Policy</li>
            </ul>
        </div>
        <div className="footer3">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li> +237-6-72-62-35-57</li>
                <li>sandrinekitio53@gmail.com</li>
            </ul>
        </div>
       </div>
       <hr />
       <p className="fcopyright">Copyright 2025 @ NUZRESt.com .All Right Reserved</p>
    </div>
  )
}

export default Footer

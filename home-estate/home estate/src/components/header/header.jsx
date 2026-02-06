import './header.css'
import Navbar from '../navbar/navbar'

const Header = () => {
  return (
    <div className='hcont' id='header'>
        <Navbar/>
        <div className="htext">
            <h1>ScreamH offers you your <br /> Dream House</h1>
            <div className="btn">
                <a href="#project" className='b2'>projects</a>
                <a href="#contact" className='b1'>contact</a>
            </div>
        </div>
    </div>
  )
}

export default Header

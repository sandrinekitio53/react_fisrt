import { assets } from '../../../assets/assets'
import './about.css'

const About = () => {
  return (
    <div className='aboutcont' id='about'>
        <h1 className='abouth'>about <span>our brand</span></h1>
        <p className='aboutp'>Passionate About Properties, Dedicated to your vision</p>
        <div className="about1">
            <img className='aimg' src={assets.he2} alt="" />
            <div className="aimgtext">
                <div className="atext1">
                    <div className="a1">
                        <p className="numa">10+</p>
                        <p className='numb'>Years of Excellence</p>
                    </div>
                    <div className="a1">
                        <p className="numa">12+</p>
                        <p className='numb'>Projects Completed</p>
                    </div>
                    <div className="a1">
                        <p className="numa">20+</p>
                        <p className='numb'>Mn. Sq. Ft Delivered</p>
                    </div>
                    <div className="a1">
                        <p className="numa">25+</p>
                        <p className='numb'>Ongoing Projects</p>
                    </div>
                </div>
                <p className='pa1'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure eos cumque facere sunt iste maxime perferendis molestias laudantium eum nam illo, aspernatur id alias r
                    atione animi, nostrum nihil 
                    tione tenetur et. Nemo quis quisquam eveniet magni!
                </p>
                <button className="more">learn more</button>
            </div>
        </div>
       
    </div>
  )
}

export default About

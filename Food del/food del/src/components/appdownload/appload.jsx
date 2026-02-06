import { assets } from '../../assets/assets'
import './applooad.css'

const Download = () => {
  return (
    <div className='appdownload' id='appdownload'>
        <p>For Better Experience Downlaod <br /> NUZRESt</p>
        <div className="downlaoad-platforms">
            <img src={assets.applogo} alt="" />
            <img src={assets.google} alt="" />
        </div>
      
    </div>
  )
}

export default Download

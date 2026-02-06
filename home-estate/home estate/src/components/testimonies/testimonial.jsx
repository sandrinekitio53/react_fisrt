import { icons, testimonialdata } from '../../assets/assets'
import './testimonial.css'

const Testimonial = () => {
  return (
    <div className='testcont' id='testimonies'>
        <div className="testhead">
            <h1> customer <span>testimonials</span></h1>
            <p>Real Stories from Those who found their Dream Home with Us</p>
        </div>
        <div className="timage">
            <div className="timg">
                {testimonialdata.map((testimony,index) => (
                    <div className="tesimg" key={index}>
                        <img src={testimony.image} alt={testimony.title} />
                        <h2>{testimony.name}</h2>
                        <h3>{testimony.title}</h3>
                        {/* thanks to this length, the stars will only be displayed based on the rating given */}
                        <div className="rating">
                            {Array.from({length: testimony.rating},(item,index) => (
                                <img key={index} src={icons.stars} alt="star.icons.images" />
                            ))}
                        </div>
                        <p>{testimony.text}</p>
                    </div>
                   
                    
                ))}
            </div>
        </div>
    </div>
  )
}

export default Testimonial

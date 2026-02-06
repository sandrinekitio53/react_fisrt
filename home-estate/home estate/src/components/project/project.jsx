import { useEffect, useState } from 'react'
import { Projectdata, icons } from '../../assets/assets'
import './project.css'

const Project = () => {

    const [currentIndex,setCurrentIndex] = useState(0);
    const [cardShown,setCardShown] = useState(1);

    const nextProject =() =>{
        setCurrentIndex((prevIndex) => (prevIndex + 1) % Projectdata.length)
    }
    const prevProject =() =>{
        setCurrentIndex((prevIndex) => prevIndex === 0 ? Projectdata.length - 1 : prevIndex -1 )
    }

   

  return (
    <div className='procont' id='project'>
        <div className="prohead">
            <h1>projects <span>completed</span></h1>
            <p>Crafting spaces,building legacies-explore our portfolio</p>      
        </div>

        <div className="slider">
            <button className="sbtn s1" onClick={prevProject}>
                <img onClick={prevProject} src={icons.left} alt="previous" />
            </button>
            <button className="sbtn s2" onClick={nextProject} >
                <img onClick={nextProject}  src={icons.right} alt="next" />
            </button>
        </div>

        {/* slider images */}
        <div className="simage">
            <div className="simg" style={{transform :`translateX(-${(currentIndex * 100) / cardShown}%)`}} >
                {Projectdata.map((project,index) => (
                    <div className="proimg" key={index}>
                        <img src={project.Image} alt={project.title} />
                        <div className="proinfo">
                            <div className="proimfo1">
                                <h2 >{project.title}</h2>
                                <p>
                                    {project.price} <span>|</span> {project.location}
                                </p>
                            </div>
                        </div>
                        
                    </div>
                ))}
            </div>
        </div>
       
    </div>
  )
}

export default Project

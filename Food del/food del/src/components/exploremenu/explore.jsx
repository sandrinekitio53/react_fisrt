import './explore.css'
import { menulist } from '../../assets/assets'

const ExploreMenu = ({category,setCategory}) => {
  return (
    <div className='Econtainer' id='Econtainer'>
        <h2>explore our Kmenu </h2>
        <p className='pexplore'>Discover the cameroon culture and history through these different and amazing choices.</p> 
        <div className="explorelist">
            {menulist.map((item,index) =>{
                return(
                    <div onClick={() => setCategory(prev=>prev===item.menu_name?"All" : item.menu_name)} key={index} className="exploremenuitem">
                        <img className={category===item.menu_name?"actives" : ""} src={item.menu_image} alt="" />
                        <p>{item.menu_name}</p>

                    </div>
                )
            })}
        </div>  
        <hr />   
    </div>
  )
}

export default ExploreMenu

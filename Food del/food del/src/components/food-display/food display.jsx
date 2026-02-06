import { useContext } from 'react'
import './foodisplay.css'
import { StoreContext } from '../../context/context'
import FoodItem from '../fooditem/fooditem'

const FoodDisplay = ({category}) => {

   const { food_list } = useContext(StoreContext)

  return (
    <div className='foodisplay' id='foodisplay'>
        <h2> Top Kamer Dishes </h2>
        <div className="foodisplay-list">
            {food_list.map((item,index)=>{
                if( category==="All" || category===item.category) {
                    return <FoodItem key={index} id={item._id} name={item.name} description={item.description} price={item.price}  image={item.image}/>
                }

            })}
        </div>
    </div>
  )
}

export default FoodDisplay

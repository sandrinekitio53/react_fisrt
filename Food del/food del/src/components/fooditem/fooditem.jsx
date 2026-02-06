import { useContext, useState } from 'react'
import './fooditem.css'
import { StoreContext } from '../../context/context'

const FoodItem = ({id,name,price,description,image}) => {
 
    // const [itemCount,setItemCount] = useState(0) 
    const {cartItem,addToCart,removefromCart} = useContext(StoreContext);

  return (
    <div className='food-item'>
        <div className="fi-image">
            <img className='fooditem-image' src={image} alt="" />
            {!cartItem[id]
              ?<div onClick={() => addToCart(id)} className="addicon"><i class="bi bi-plus-circle-fill"></i></div>
              : <div className="fi-counter">
                  <div onClick={() =>removefromCart(id)} className="removeicon"><i class="bi bi-patch-minus-fill"></i></div>
                  <p>{cartItem[id]}</p>
                  <div onClick={() => addToCart(id)} className="addicon1"><i class="bi bi-patch-plus-fill"></i></div>
              </div>
            }
        </div>
        <div className="fi-info">
            <div className="fi-rating">
                <p>{name}</p>
                <div className="stars">
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                    <i class="bi bi-star-fill"></i>
                </div>
            </div>
            <p className="fi-desc">{description}</p>
            <p className="fi-price">{price}</p>
        </div>
      
    </div>
  )
}

export default FoodItem

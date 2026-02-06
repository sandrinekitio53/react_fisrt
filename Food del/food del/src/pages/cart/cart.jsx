import { useContext } from 'react'
import './cart.css'
import { StoreContext } from '../../context/context'
import { useNavigate } from 'react-router-dom';

const Cart = () => { 

    const{cartItem,food_list,removefromCart,getTotalCartAmount} = useContext(StoreContext);
    const  navigate = useNavigate();
    
  return (
    <div className='cartcont'>
      <div className="cart-item">
        <div className="CItitle Cip">
            <p>Items</p>
            <p>title</p>
            <p>price</p>
            <p>quantity</p>
            <p>total</p>
            <p>remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item,index) => {
            const price1 = Number(item.price);
            const number1 =  Number(cartItem[item._id]);

            if(cartItem[item._id] >0){
                return(
                    <>
                    <div className="CItitle CI-item" >
                        <img src={item.image} alt="" />
                        <p>{item.name}</p>
                        <p>{item.price}frs</p>
                        <p>{cartItem[item._id]}</p>
                        <p>{price1*number1}frs</p>
                        <p onClick={() => removefromCart(item._id)} className='cross'>x</p>     
                                           
                        {/* <p>{item.name}</p> */}
                    </div>
                    <hr />
                    </>
                )
            }
        })}
      </div>
      <div className="cart-bottom">
         <div className="cart-total">
            <h2>cart totals</h2>
          <div>
                <div className="cart-total-details">
                    <p>Subtotal</p>
                    <p>{getTotalCartAmount()}frs</p>
                </div>
                <hr />
                <div className="cart-total-details">
                    <p>Delivery Fee</p>
                    <p>{getTotalCartAmount() === 0?0:500}frs</p>
                </div>
                <hr />
                <div className="cart-total-details">
                    <p>Total</p>
                    <p>{getTotalCartAmount() ===0 ? 0: getTotalCartAmount()+500}frs</p>
                </div>
            </div>
            <button onClick={() => navigate('/order')}>PROCEED TO CHECKOUT</button>
         </div>
         <div className="cart-promocode">
            <div>
                <p>If you have a promocode , Enter it here</p>
                <div className="promocode-input">
                    <input type="text"  placeholder='Promo Code'/>
                    <button>Submit</button>
                </div>
            </div>
         </div>
      </div>
    </div>
  )
}

export default Cart

import { useContext } from 'react';
import './placeorder.css'
import { StoreContext } from '../../context/context';

const Placeorder = () => {
    const { getTotalCartAmount} = useContext(StoreContext)
    return(
       <form  className="placecon">
        <div className="place1">
            <p className="ptitle">Delivery Information</p>
            <div className="name-fields">
                <div className="pi1">
                    <label htmlFor="fsname">First Name</label><br/>
                    <input type="text" />
                </div>
                <div className="pi1">
                    <label htmlFor="lsname">Last Name</label>
                    <input type="text" />
                </div>
            </div>
            <label htmlFor="email">email</label>
            <input type="email" />
            <label htmlFor="street">street Name</label>
            <input type="text" />
            <div className="name-fields">
                <label htmlFor="city">City</label>
                <input type="text" />
                <label htmlFor="qter">Quarter</label>
                <input type="text" />
            </div>
            <div className="name-fields">
                <label htmlFor="Zcode">Zipcode</label>
                <input type="text" />
                <label htmlFor="country">Country</label>
                <input type="text" />
            </div>
            <label htmlFor="Phone"> Mobile Phone</label>
            <input type="text" />
        </div>
        <div className="place2">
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
            <button>PROCEED  TO PAYMENT</button>
         </div>
        </div>
       </form>
    );
};

export default Placeorder
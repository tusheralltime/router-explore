import React, {  useContext } from 'react';
import { CartContext } from '../Providers/CartContext';


const Cart = () => {
        const {cart,setCart} = useContext(CartContext);
        console.log(cart)
    return (
        <div>
            {cart.map(plant => (
                <p key={plant.id}>{plant.name}</p>
            ))
                
            }
        </div>
    );
};

export default Cart;
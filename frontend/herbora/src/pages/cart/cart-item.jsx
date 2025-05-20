import React, { useContext } from "react";
import { ShopContext } from "../../context/shop-context";

export const CartItem = (props) => {
  const { id, productName, price, productImage } = props.data;
  const { cartItems, addToCart, removeFromCart, updateCartItemCount } =
    useContext(ShopContext);

  return (
    <div className="cartItem">
      <img src={productImage} />
      <div className="description">
        <p>
          <b>{productName}</b>
        </p>
        <p> Price: Rs {price}</p>
        <div className="countHandler">
          <button style={{marginTop:"20px",paddingTop:"6px",paddingLeft:"10px",paddingRight:"10px",height:"40px",width:"auto"}}onClick={() => removeFromCart(id)}> - </button>
          <input
            value={cartItems[id]}
            onChange={(e) => updateCartItemCount(Number(e.target.value), id)}
            style={{backgroundColor:"transparent"}}/>
          <button style={{marginTop:"20px",paddingTop:"6px",paddingLeft:"10px",paddingRight:"10px",height:"40px",width:"auto"}}onClick={() => addToCart(id)}> + </button>
        </div>
      </div>
    </div>
  );
};

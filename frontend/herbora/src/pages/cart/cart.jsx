import React, { useContext } from "react";
import { ShopContext } from "../../context/shop-context";
import { PRODUCTS } from "../../products";
import { CartItem } from "./cart-item";
import { Checkout } from "../checkout";  // Import Checkout component
// Import Bootstrap styles
import "./cart.css";

export const Cart = ({ setActivePage }) => {
  const { cartItems, getTotalCartAmount } = useContext(ShopContext);
  const totalAmount = getTotalCartAmount();

  const handleCheckout = () => {
    setActivePage("checkout"); // Set active page to checkout
  };

  const handleContinueShopping = () => {
    setActivePage("shop"); // Set active page to shop (to show the Shop page)
  };

  return (
    <div className="cart container">
      <div>
        <h1 style={{ marginTop: "5rem"}}>Your Cart Items</h1>
      </div>

      <div className="cart-items">
        {PRODUCTS.map((product) => {
          if (cartItems[product.id] !== 0) {
            return <CartItem key={product.id} data={product} />;
          }
          return null;
        })}
      </div>

      {totalAmount > 0 ? (
        <div className="checkout">
          <p>Subtotal: Rs{totalAmount}</p>
          <p>Shipping: Free</p>
          <p>Tax: Rs30</p>
          <h3>Total: Rs{totalAmount + 30}</h3>

          <button className="btn btn-primary" onClick={handleContinueShopping}>Continue Shopping</button>
          <button className="btn btn-success" onClick={handleCheckout}>Proceed to Checkout</button>
        </div>
      ) : (
        <h1>Your Shopping Cart is Empty</h1>
      )}
    </div>
  );
};

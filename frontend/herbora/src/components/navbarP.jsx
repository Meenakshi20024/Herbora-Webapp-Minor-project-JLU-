import React from "react";
import { ShoppingCart } from "phosphor-react";
import "./navbarP.css";

export const NavbarP = ({ setActivePage }) => {
  return (
    <div className="navbar">
      <div className="links">
        <button onClick={() => setActivePage("shop")}>Shop</button>
        <button onClick={() => setActivePage("cart")}>
          <ShoppingCart size={32} />
        </button>
        <button onClick={() => setActivePage("checkout")}>Checkout</button>
      </div>
    </div>
  );
};

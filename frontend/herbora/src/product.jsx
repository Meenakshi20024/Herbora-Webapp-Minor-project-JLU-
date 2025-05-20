
import { NavbarP } from "./components/navbarP";
import { Shop } from "./pages/shop/shop";
import { Contact } from "./pages/contact";
import { Cart } from "./pages/cart/cart";
import { Checkout } from "./pages/checkout";
import { ShopContextProvider } from "./context/shop-context";
import { useState } from "react";
import './App.css';

function Product() {
  const [activePage, setActivePage] = useState("shop");

  const renderPage = () => {
    switch (activePage) {
      case "shop":
        return <Shop setActivePage={setActivePage} />;
      
      case "cart":
        return <Cart setActivePage={setActivePage} />;
      case "checkout":
        return <Checkout setActivePage={setActivePage} />;
      default:
        return <Shop setActivePage={setActivePage} />;
    }
  };

  return (
    <div style={{backgroundColor: '#E3F0AF',  alignItems:'center', color:'brown'}}>
      <ShopContextProvider>
        <NavbarP setActivePage={setActivePage} />
        
        {renderPage()}
      </ShopContextProvider>
    </div>
  );
}

export default Product;

import React from "react";
import { PRODUCTS } from "../../products";
import { Product } from "./product";
import "./shop.css";


export const Shop = () => {
  return (
    <div className="shop">
      <div className="shopTitle">
        <div className="hero-banner">
          <h1>Flavors of Herbora</h1>
          <h6>Find your Herbal Bliss !</h6>
        </div>
      </div>

      <div className="products">
        {PRODUCTS.map((product) => (
          <div className="flip-card" key={product.id}>
            <div className="flip-card-inner">
              {/* FRONT: Just the image */}
              <div className="flip-card-front">
                
              <Product data={product} />
              </div>

              {/* BACK: Full product component (includes image again) */}
              <div className="flip-card-back">
                
                <Product data={product} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

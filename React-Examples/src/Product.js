import React from "react";
import "./Product.css";
function Product({ pname, price, soldBy = "Online", inStock = true }) {
  return (
    <div className="prodStyle">
      <h2>Product: {pname}</h2>
      <h2>Price: {price}</h2>
      <h2>Vendor: {soldBy}</h2>
      {inStock ? (
        <button>AddToCart</button>
      ) : (
        <span style={{ color: "Red" }}>Out Of Stock</span>
      )}
    </div>
  );
}

export default Product;

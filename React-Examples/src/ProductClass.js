import React, { Component } from "react";
import "./Product.css";
class ProductClass extends Component {
  render() {
    return (
      <div className="prodStyle">
        <h2>Product: {this.props.pname}</h2>
        <h2>Price: {this.props.price}</h2>
        <h2>Vendor: {this.props.soldBy}</h2>
      </div>
    );
  }
}

export default ProductClass;

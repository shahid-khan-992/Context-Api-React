import React, { useContext } from "react";
import { ProductContext } from "./ProductContext"; // ProductContext को import किया

const ProductList = () => {
  const { products, setProducts } = useContext(ProductContext); // ProductContext से products नाम का data लिया

  const handleDelete = (id) => {
    const filteredData = products.filter(item => item.id !== id);
    setProducts(filteredData);
  };

  return (
    <div className="product-wrapper-dark"> {/* dark background वाला wrapper */}
      <h2>Available Products</h2> {/* heading दिखा रहे */}
      
      {products.map((item) => ( // सारे products को map करके दिखा रहे
        <div key={item.id} className="product-item"> {/* हर product के लिए ek card */}
          <p>
            {item.title} - ₹{item.price} {/* product का नाम और price दिखा रहे */}
          </p>

          <button onClick={() => handleDelete(item.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;

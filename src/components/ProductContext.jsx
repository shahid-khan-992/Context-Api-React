import { createContext, useState } from "react";

// Context बनाया ताकि data को globally use किया जा सके | 1 CONTEXT BANAYE
export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  // products नाम का state बनाया जिसमें 5 product items हैं | 2 DATA BANAYE
  const [products, setProducts] = useState([
    { id: 1, title: "Banana", price: 10 },
    { id: 2, title: "Apple", price: 20 },
    { id: 3, title: "Mango", price: 30 },
    { id: 4, title: "Milk", price: 10 },
    { id: 5, title: "Butter", price: 70 },
  ]);

  return (
    // ProductContext.Provider से context value provide की जा रही | 3 DATA SEND KIYE
    <ProductContext.Provider value={{ products, setProducts }}>
      {children} {/* जो bhi child component है, वो is context ka data use kar sakega */}
    </ProductContext.Provider>
  );
};

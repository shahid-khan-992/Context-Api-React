import React from 'react';
import { ProductProvider } from './components/ProductContext'; // ProductContext को import किया जो data provide करता है
import ProductList from './components/ProductList'; // ProductList component को import किया
import './App.css' // custom CSS file को import किया

function App() {
  return (
    // पूरा App अब ProductProvider के अंदर है, जिससे context में data available रहेगा
    <ProductProvider>
      <ProductList /> {/* ProductList component को render किया */}
    </ProductProvider>
  );
}

export default App;

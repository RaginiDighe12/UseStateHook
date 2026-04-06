import ProductCard from "./ProductCard.jsx";
import "./App.css";

function App() {
  return (
      
      <div >
         <h1>Products</h1>
      <div class="product-container">
      <ProductCard
        title="Smartphone"
        price={15000}
        imageUrl="https://cdn-icons-png.flaticon.com/128/2920/2920329.png"
        description="A high quality smartphone portable for use."

      />
      <ProductCard
        title="Laptop"
        price={60000}
        imageUrl="https://cdn-icons-png.flaticon.com/128/189/189561.png"
        description="A powerful tool useful for student."

      />

      </div>
    </div>
  );
}
export default App; 
import { useEffect, useState } from "react";
import "./App.css";

function Header() {
  return (
    <header>
      <h1>Discover Our Products</h1>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <h4>BE THE FIRST TO KNOW</h4>
      <p>Sign up for updates from metta muse.</p>
      <input type="text" placeholder="Enter your e-mail" />
    </footer>
  );
}

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("API error:", err));
  }, []);

  return (
    <>
      <Header />

      <div className="main-container">
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.title} />
              <h3>{product.title}</h3>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default App;


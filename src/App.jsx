import { Routes, Route, Link } from "react-router-dom";
import Products from "./pages/Products";

function Home() {
  return (
    <div>
      <h1>Home Page</h1>
      <p>Welcome to the admin dashboard</p>
    </div>
  );
}

function AddProduct() {
  return (
    <div>
      <h1>Add Product Page</h1>
      <p>We will build the form here next</p>
    </div>
  );
}

function App() {
  return (
    <div>
      {/* Navigation */}
      <nav style={{ display: "flex", gap: "10px", padding: "10px" }}>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/add">Add Product</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/add" element={<AddProduct />} />
      </Routes>
    </div>
  );
}

export default App;
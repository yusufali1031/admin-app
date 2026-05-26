import { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:6001/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const toggleSoldOut = (product) => {
    fetch(`http://localhost:6001/products/${product.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        isSoldOut: !product.isSoldOut,
      }),
    })
      .then((res) => res.json())
      .then((updatedProduct) => {
        setProducts((prev) =>
          prev.map((p) =>
            p.id === updatedProduct.id ? updatedProduct : p
          )
        );
      });
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Products Page</h1>

      {/* SEARCH INPUT */}
      <input
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "10px" }}
      />

      {filteredProducts.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid gray",
            margin: 10,
            padding: 10,
            opacity: p.isSoldOut ? 0.5 : 1,
          }}
        >
          <img src={p.image} alt={p.name} width="100" />
          <h3>{p.name}</h3>
          <p>${p.price}</p>

          <button onClick={() => toggleSoldOut(p)}>
            {p.isSoldOut ? "Mark In Stock" : "Mark Sold Out"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default Products;
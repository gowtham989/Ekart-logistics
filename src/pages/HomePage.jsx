import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";
import Navbar from "../components/Navbar";

// Sample products
const sampleProducts = [
  {
    id: "1",
    name: "iPhone 14 Pro",
    description: "Apple smartphone with A16 Bionic chip, 128GB storage.",
    price: 124999,
    image:
      "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-14-pro-model-unselect-gallery-1-202209?wid=512&hei=512&fmt=jpeg&qlt=95&.v=1660753619946",
    category: "Mobiles",
  },
  {
    id: "2",
    name: "Samsung Galaxy S25 Ultra",
    description: "Flagship Android phone with 256GB storage.",
    price: 99999,
    image:
      "https://rukminim2.flixcart.com/image/704/844/xif0q/mobile/r/z/k/-original-imahfvuaem8tpuen.jpeg?q=90&crop=false",
  },
 

  {
    id: "5",
    name: "Sony WH-1000XM4 Headphones",
    description: "Wireless noise-cancelling headphones.",
    price: 24999,
    image: "https://m.media-amazon.com/images/I/71o8Q5XJS5L._SX679_.jpg",
    category: "Electronics",
  },
  {
    id: "6",
    name: "Dell Inspiron Laptop",
    description: '15.6" FHD, Intel i5, 8GB RAM, 512GB SSD.',
    price: 58999,
    image:
      "https://i.dell.com/sites/csimages/Video_Imagery/all/inspiron-15-3511-laptop-campaign-hero-504x350-ng.psd",
    category: "Electronics",
  },
];

const HomePage = () => {
  const [products, setProducts] = useState(sampleProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const userId = "test-user"; // testing user

  // Search filter
  useEffect(() => {
    if (searchTerm) {
      setProducts(
        sampleProducts.filter(
          (p) =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.category.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    } else {
      setProducts(sampleProducts);
    }
  }, [searchTerm]);

  // Add to cart
  const handleAddToCart = async (product) => {
    try {
      await api.post("/cart/add", {
        userId,
        product: {
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        },
      });
      navigate("/cart"); // redirect to cart
    } catch (err) {
      console.error("Failed to add product:", err.response?.data || err);
      alert("Failed to add product to cart");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container py-4">
        {/* Hero Section */}
        <div className="row align-items-center mb-4 bg-white rounded shadow p-4">
          <div className="col-md-7">
            <h1 className="fw-bold mb-2">Welcome to Ekart Logistics</h1>
            <p className="mb-3 text-muted">
              Ekart Logistics is your trusted partner for fast, secure, and reliable delivery
              services. Explore our featured products and experience seamless logistics solutions.
            </p>
            <ul className="list-unstyled mb-3">
              <li className="mb-2">
                <i className="bi bi-truck me-2 text-primary"></i>Nationwide Delivery
              </li>
              <li className="mb-2">
                <i className="bi bi-clock me-2 text-success"></i>24/7 Customer Support
              </li>
              <li className="mb-2">
                <i className="bi bi-geo-alt me-2 text-warning"></i>Live Shipment Tracking
              </li>
              <li className="mb-2">
                <i className="bi bi-box-seam me-2 text-info"></i>Safe & Secure Packaging
              </li>
            </ul>
          </div>
          <div className="col-md-5 text-center">
            <img
              src="https://images.unsplash.com/photo-1515165562835-cf7747d3b6b5?auto=format&fit=crop&w=500&q=80"
              alt="Ekart Logistics"
              className="img-fluid rounded"
            />
          </div>
        </div>

        {/* Search Bar */}
        <div className="row mb-4">
          <div className="col-md-6 mx-auto">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-control"
              placeholder="Search products, categories..."
            />
          </div>
        </div>

        {/* Products Section */}
        <h2 className="mb-3 fw-bold text-center">Our Products</h2>
        <div className="row">
          {products.length === 0 && (
            <div className="col-12 text-center text-muted py-5">
              <h5>No products found.</h5>
            </div>
          )}
          {products.map((p) => (
            <div key={p.id} className="col-md-4 col-lg-3 mb-4">
              <div className="card h-100 shadow-sm">
                <img src={p.image} className="card-img-top" alt={p.name} />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{p.name}</h5>
                  <p className="card-text text-muted">{p.description}</p>
                  <span className="badge bg-secondary mb-2">{p.category}</span>
                  <div className="mt-auto d-flex justify-content-between align-items-center">
                    <span className="fw-bold text-primary">₹{p.price}</span>
                    <button
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => handleAddToCart(p)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-5 py-3 text-center text-muted small">
          <span className="fw-bold">Ekart Logistics</span> &copy; {new Date().getFullYear()}
        </footer>
      </div>
    </div>
  );
};

export default HomePage;

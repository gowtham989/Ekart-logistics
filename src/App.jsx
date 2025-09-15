import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import IndexNavbar from "./components/IndexNavbar";
import IndexPage from "./pages/IndexPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Contactus from "./pages/Contactus";
import Ourservices from "./pages/Ourservices";
import WishlistPage from "./pages/WishlistPage";
import CartPage from "./pages/CartPage";

function Layout({ children }) {
  const location = useLocation();
  const isIndexPage = location.pathname === "/";

  return (
    <>
      {isIndexPage && <IndexNavbar />}
      <main style={{ padding: "1rem" }}>{children}</main>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<IndexPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/contactus" element={<Contactus />} />
            <Route path="/services" element={<Ourservices />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;

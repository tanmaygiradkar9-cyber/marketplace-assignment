import { Routes, Route, Link, Navigate } from "react-router-dom";
import Register from "./Register.jsx";
import AddListing from "./AddListing.jsx";
import Listings from "./Listings.jsx";
import ListingDetail from "./ListingDetail.jsx";

export default function App() {
  return (
    <>
      <nav className="navbar">
        <Link to="/listings" className="brand">Marketplace</Link>
        <div className="spacer" />
        <Link to="/register">Sign up</Link>
        <Link to="/add-listing" className="btn-sell">+ SELL</Link>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/listings" replace />} />
          <Route path="/register" element={<Register />} />
          <Route path="/add-listing" element={<AddListing />} />
          <Route path="/listings" element={<Listings />} />
          <Route path="/category/:categoryId" element={<Listings />} />
          <Route path="/city/:city" element={<Listings />} />
          <Route path="/city/:city/category/:categoryId" element={<Listings />} />
          <Route path="/listing/:id" element={<ListingDetail />} />
        </Routes>
      </div>
    </>
  );
}
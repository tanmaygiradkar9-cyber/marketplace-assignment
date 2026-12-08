import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const API = "http://localhost:8080/api";

export default function Listings() {
  // URL decides which page this is: city and/or categoryId may be missing
  const { city, categoryId } = useParams();
  const [listings, setListings] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch(`${API}/categories`)
      .then((res) => res.json())
      .then(setCategories);
  }, []);

  // Re-fetch whenever the URL filter changes
  useEffect(() => {
    const params = new URLSearchParams();
    if (city) params.append("city", city);
    if (categoryId) params.append("categoryId", categoryId);

    fetch(`${API}/listings?${params}`)
      .then((res) => res.json())
      .then(setListings);
  }, [city, categoryId]);

  const category = categories.find((c) => String(c.id) === categoryId);

  let title = "Fresh Recommendations";
  if (city && category) title = `${category.name} in ${city}`;
  else if (city) title = `Listings in ${city}`;
  else if (category) title = category.name;

  // Chips keep the city filter if one is already selected
  const chipLink = (id) => (city ? `/city/${city}/category/${id}` : `/category/${id}`);
  const allLink = city ? `/city/${city}` : "/listings";

  return (
    <div>
      <h2 style={{ marginBottom: 4 }}>{title}</h2>
      <small>{listings.length} items found</small>

      <div className="chips">
        <Link to={allLink} className={`chip ${!categoryId ? "active" : ""}`}>All</Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            to={chipLink(c.id)}
            className={`chip ${String(c.id) === categoryId ? "active" : ""}`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      <div className="grid">
        {listings.map((l) => (
          <div className="card" key={l.id}>
            <div className="card-top">
              <Link to={`/category/${l.category?.id}`} className="tag">{l.category?.name}</Link>
              <span className="type">{l.type}</span>
            </div>
            <div className="price">₹ {Number(l.price).toLocaleString("en-IN")}</div>
            <div className="card-name">{l.name}</div>
            <Link to={`/city/${l.city}`} className="location">📍 {l.area}, {l.city}</Link>
            <Link to={`/listing/${l.id}`} className="btn-outline">View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
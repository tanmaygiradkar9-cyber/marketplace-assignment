import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ListingDetail() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/api/listings/${id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then(setListing);
  }, [id]);

  if (!listing) return <p>Loading...</p>;

  return (
    <div className="detail">
      <span className="type">{listing.type}</span>
      <h2 style={{ margin: 0 }}>{listing.name}</h2>
      <div className="price">₹ {Number(listing.price).toLocaleString("en-IN")}</div>
      <div>{listing.category?.name} &gt; {listing.subcategory?.name}</div>
      <p>{listing.detail}</p>
      <div>📍 {listing.area}, {listing.city}, {listing.state}, {listing.country}</div>
      <small>Posted by {listing.user?.name}</small>
    </div>
  );
}
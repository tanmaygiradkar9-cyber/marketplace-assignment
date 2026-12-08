import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // CHANGE 1: new import

const API = "http://localhost:8080/api";

export default function AddListing() {
  const navigate = useNavigate(); // CHANGE 2: first line inside the component

  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    type: "PRODUCT",
    name: "",
    detail: "",
    categoryId: "",
    subcategoryId: "",
    country: "",
    state: "",
    city: "",
    area: "",
    price: "",
  });

  const user = JSON.parse(localStorage.getItem("user"));

  // Load categories once when the page opens
  useEffect(() => {
    fetch(`${API}/categories`)
      .then((res) => res.json())
      .then(setCategories);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // When a category is chosen, load only its subcategories
  const handleCategoryChange = (e) => {
    const categoryId = e.target.value;
    setForm({ ...form, categoryId, subcategoryId: "" });
    fetch(`${API}/categories/${categoryId}/subcategories`)
      .then((res) => res.json())
      .then(setSubcategories);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const body = {
      type: form.type,
      name: form.name,
      detail: form.detail,
      category: { id: form.categoryId },
      subcategory: { id: form.subcategoryId },
      country: form.country,
      state: form.state,
      city: form.city,
      area: form.area,
      price: Number(form.price),
      user: { id: user.id },
    };

    const res = await fetch(`${API}/listings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    // CHANGE 3: listing is saved, so show it on the frontend right away
    if (res.ok) {
      navigate("/listings");
    } else {
      setMessage("Something went wrong");
    }
  };

  if (!user) return <p>Please register first.</p>;

  return (
    <div className="auth-page">
      {/* CHANGE 3: className instead of the inline grid style */}
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Add Listing</h2>

        <select name="type" value={form.type} onChange={handleChange}>
          <option value="PRODUCT">Product</option>
          <option value="SERVICE">Service</option>
        </select>

        <input name="name" placeholder="Name" onChange={handleChange} required />
        <textarea name="detail" placeholder="Detail" onChange={handleChange} required />

        <select value={form.categoryId} onChange={handleCategoryChange} required>
          <option value="">Select category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <select name="subcategoryId" value={form.subcategoryId} onChange={handleChange} required>
          <option value="">Select subcategory</option>
          {subcategories.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>

        <input name="country" placeholder="Country" onChange={handleChange} required />
        <input name="state" placeholder="State" onChange={handleChange} required />
        <input name="city" placeholder="City" onChange={handleChange} required />
        <input name="area" placeholder="Area" onChange={handleChange} required />
        <input name="price" type="number" placeholder="Price" onChange={handleChange} required />

        <button type="submit">Submit</button>
        {message && <p className="error">{message}</p>}
      </form>
    </div>
  );
}
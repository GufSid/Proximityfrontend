import { useState } from "react";

export function BusinessRegistration() {
  const [formData, setFormData] = useState({
    address: "",
    city: "",
    state: "",
    country: "",
    latitude: "",
    longitude: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:8080/proximity/v1/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        console.log("Response status:", res.status);
        if (!res.ok) {
          throw new Error("Request failed");
        }
        return res.text();
      })
      .then((data) => {
        console.log("Success:", data);
        alert("Business registered successfully!");
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        alert("Failed to register business");
      });

    console.log("Registering business:", formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Business Registration</h2>

      <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
      <input name="city" placeholder="City" value={formData.city} onChange={handleChange} required />
      <input name="state" placeholder="State" value={formData.state} onChange={handleChange} required />
      <input name="country" placeholder="Country" value={formData.country} onChange={handleChange} required />
      <input name="latitude" placeholder="Latitude" value={formData.latitude} onChange={handleChange} required />
      <input name="longitude" placeholder="Longitude" value={formData.longitude} onChange={handleChange} required />

      <button type="submit">Register</button>
    </form>
  );
}

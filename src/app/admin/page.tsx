"use client";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [form, setForm] = useState({ name: "", location: "", image: "", categories: "" });

  const fetchRestaurants = async () => {
    const res = await fetch("/api/restaurants");
    const data = await res.json();
    setRestaurants(data);
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const handleAdd = async () => {
    await fetch("/api/restaurants", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, categories: form.categories.split(",") }),
    });
    setForm({ name: "", location: "", image: "", categories: "" });
    fetchRestaurants();
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/restaurants/${id}`, { method: "DELETE" });
    fetchRestaurants();
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Admin – Manage Restaurants</h1>

      <div className="space-y-2 mb-6">
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2 rounded w-full"
        />
        <input
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          className="border p-2 rounded w-full"
        />
        <input
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          className="border p-2 rounded w-full"
        />
        <input
          placeholder="Categories (comma separated)"
          value={form.categories}
          onChange={(e) => setForm({ ...form, categories: e.target.value })}
          className="border p-2 rounded w-full"
        />
        <button onClick={handleAdd} className="bg-pink-600 text-white px-4 py-2 rounded">
          Add Restaurant
        </button>
      </div>
      <ul className="space-y-4">
        {restaurants.map((r) => (
          <li key={r._id} className="border p-4 rounded flex justify-between items-center">
            <div>
              <h2 className="font-bold">{r.name}</h2>
              <p>{r.location}</p>
              <p className="text-sm text-gray-500">{r.categories?.join(", ")}</p>
            </div>
            <button
              onClick={() => handleDelete(r._id)}
              className="bg-pink-600 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

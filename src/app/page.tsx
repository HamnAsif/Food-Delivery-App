"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [foodItems, setFoodItems] = useState<any[]>([]);
  const [search, setSearch] = useState("");


  useEffect(() => {
    fetch("/api/restaurants")
      .then((res) => res.json())
      .then((data) => setRestaurants(data.restaurants));
  }, []);

  const handleSearch = async () => {
    const res = await fetch(`/api/food?search=${search}`);
    const data = await res.json();
    setFoodItems(data.items);
  };

  return (
    <div className="flex flex-col h-screen">
      <nav className="sticky top-0 z-50 bg-white py-4 px-20 flex justify-start space-x-10 shadow-md">
        <Link href="/" className="text-gray-600 hover:text-black text-lg">
          Delivery
        </Link>
        <Link href="/Pickup" className="text-gray-600 hover:text-black text-lg">
          Pick-up
        </Link>
        <Link href="/Pandamart" className="text-gray-600 hover:text-black text-lg">
          pandamart
        </Link>
        <Link href="/Shops" className="text-gray-600 hover:text-black text-lg">
          shops
        </Link>
        <Link href="/Caterers" className="text-gray-600 hover:text-black text-lg">
          caterers
        </Link>
      </nav>

      <div className="flex flex-1 overflow-hidden">

        <aside className="w-72 bg-white p-6 border-r overflow-y-auto">
          <h2 className="text-lg font-bold mb-4">Filters</h2>


          <div className="mb-6">
            <h3 className="font-semibold text-gray-800">Sort by</h3>
            <div className="flex flex-col space-y-2 mt-2 text-gray-700">
              <label><input type="radio" name="sort" defaultChecked /> Relevance</label>
              <label><input type="radio" name="sort" /> Fastest delivery</label>
              <label><input type="radio" name="sort" /> Distance</label>
              <label><input type="radio" name="sort" /> Top rated</label>
            </div>
          </div>


          <div className="mb-6">
            <h3 className="font-semibold text-gray-800">Quick filters</h3>
            <div className="flex flex-col gap-2 mt-2">
              <button className="px-4 py-2 border rounded-full text-gray-700 hover:bg-gray-100">
                Ratings 4+
              </button>
              <button className="px-4 py-2 border rounded-full text-gray-700 hover:bg-gray-100">
                Super restaurant
              </button>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold text-gray-800">Offers</h3>
            <div className="flex flex-col space-y-2 mt-2 text-gray-700">
              <label><input type="checkbox" /> Free delivery</label>
              <label><input type="checkbox" /> Accepts vouchers</label>
              <label><input type="checkbox" /> Deals</label>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800">Cuisines</h3>
            <input
              type="text"
              placeholder="Search for cuisines"
              className="w-full border p-2 rounded mt-2 mb-4"
            />
            <div className="flex flex-col space-y-2 text-gray-700">
              <label><input type="checkbox" /> American</label>
              <label><input type="checkbox" /> BBQ</label>
              <label><input type="checkbox" /> Beverages</label>
              <label><input type="checkbox" /> Burgers</label>
              <label><input type="checkbox" /> Chinese</label>
              <label><input type="checkbox" /> Desserts</label>
              <label><input type="checkbox" /> Fast Food</label>
              <label><input type="checkbox" /> Haleem</label>
              <label><input type="checkbox" /> Halwa Puri</label>
            </div>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">

          <section className="mb-10">
            <div className="flex gap-2 mb-6">
              <input
                type="text"
                placeholder="Search for restraunts, cuisines, and dishes"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
                className="bg-gray-100 p-4 text-lg flex-1 rounded-full text-gray-700"
              />
            </div>

          <div className="mb-8">
            <div className="bg-pink-100 p-6 rounded-lg flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">
                  Sign up for free delivery on your first order
                </h2>
                <button className="mt-3 bg-pink-500 text-white px-5 py-2 rounded-lg hover:bg-pink-600">
                  Sign up
                </button>
              </div>
              <img src="/panda.png" alt="panda" className="w-28 h-28" />
            </div>
          </div>


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {foodItems.map((item) => (
                <div
                  key={item._id}
                  className="bg-white border rounded-lg shadow hover:shadow-lg transition p-4"
                >
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-gray-600">Price: Rs.{item.price}</p>
                  <p className="text-gray-600">
                    Restaurant: {item.restaurant?.name || "Unknown"}
                  </p>

                  {item.category && (
                    <p className="text-gray-600">Category: {item.category}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          
          <h2 className="text-2xl font-bold mb-4">Your daily deals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-4 bg-white border rounded-lg shadow hover:shadow-lg transition">
              <h3 className="font-semibold">Deal for Rs. 1560</h3>
              <img src="/food1.png" className="mt-3 rounded" alt="deal" />
            </div>
            <div className="p-4 bg-white border rounded-lg shadow hover:shadow-lg transition">
              <h3 className="font-semibold">Deal for Rs. 299</h3>
              <img src="/food2.png" className="mt-3 rounded" alt="deal" />
            </div>
            <div className="p-4 bg-white border rounded-lg shadow hover:shadow-lg transition">
              <h3 className="font-semibold">Homely meals with free delivery</h3>
              <img src="/food3.png" className="mt-3 rounded" alt="deal" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

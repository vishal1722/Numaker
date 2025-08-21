import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import products from "../data/products";
import TrustedByFooter from '../components/BrandName'

const categories = ["All", "Standard", "Engineering", "Outdoor", "Specialty"];

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const filteredProducts = products.filter(
    (p) =>
      (selectedCategory === "All" || p.category === selectedCategory) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
    <motion.div
      className="min-h-screen bg-gray-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Header */}
      <header className="bg-yellow-400 p-4 flex justify-between items-center shadow-md sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            className="sm:hidden"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
          <motion.img
            src="/logo.png"
            alt="Infill Filament Logo"
            width={120}
            initial={{ rotateY: 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
          />
        </div>

        <input
          type="text"
          placeholder="Search filaments..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="hidden sm:block w-1/3 px-3 py-2 rounded-md border border-gray-300 shadow-sm"
        />

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/login")}
            className="bg-white text-yellow-600 font-semibold px-5 py-2 rounded-lg shadow-md
               transform transition-transform duration-300 hover:scale-105 hover:shadow-xl
               focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="bg-white text-yellow-600 font-semibold px-5 py-2 rounded-lg shadow-md
               transform transition-transform duration-300 hover:scale-105 hover:shadow-xl
               focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            Signup
          </button>
        </div>
      </header>

      {/* Sidebar + Product Grid */}
      <div className="flex">
        {/* Categories Sidebar */}
        <aside
          className={`h-full w-44 my-8 bg-white p-4 border-r border-gray-200 shadow-lg rounded-xl
    left-0 z-20 sm:static sm:block
    ${sidebarOpen ? "" : "hidden sm:block"}`}
        >
          <h2 className="text-xl font-bold mb-4 border-b border-gray-200 pb-2">
            Categories
          </h2>
          <ul className="space-y-3">
            {categories.map((cat) => (
              <motion.li
                key={cat}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <button
                  onClick={() => {
                    setSelectedCategory(cat);
                    setSidebarOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 rounded-lg flex items-center justify-between font-medium transition-all
            ${
              selectedCategory === cat
                ? "bg-yellow-300 text-yellow-900 font-bold shadow-inner ring-1 ring-yellow-400"
                : "hover:bg-gray-100 text-gray-700"
            }`}
                >
                  <span>{cat}</span>
                  {selectedCategory === cat && (
                    <span className="text-yellow-700 font-bold">✓</span>
                  )}
                </button>
              </motion.li>
            ))}
          </ul>
        </aside>

        
        <main className="flex-1 p-6 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.length === 0 ? (
            <p>No products found.</p>
          ) : (
            filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                onClick={() => navigate(`/product/${product.id}`)}
                className="cursor-pointer bg-white w-full p-8 rounded-3xl shadow-2xl 
                           hover:shadow-3xl transition-transform transform 
                           hover:-translate-y-3 hover:scale-105 
                           flex flex-col items-center md:items-start"
                initial={{ opacity: 0, y: 60, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                whileHover={{ scale: 1.07, rotateX: 5, rotateY: -5 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                viewport={{ once: true }}
              >
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full md:w-72 h-56 object-contain rounded-xl mb-6"
                  whileHover={{ scale: 1.1, rotate: 2 }}
                  transition={{ type: "spring", stiffness: 150 }}
                />
                <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
                  <h2 className="text-2xl font-extrabold mb-2">
                    {product.name}
                  </h2>
                  <p className="text-gray-600 mb-3">{product.description}</p>
                  <p className="text-2xl font-bold text-yellow-600 mb-4">
                    ${product.price}
                  </p>
                  <motion.button
                    className="bg-yellow-400 hover:bg-yellow-500 px-8 py-3 rounded-xl font-semibold shadow-lg"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Details
                  </motion.button>
                </div>
              </motion.div>
            ))
          )}
        </main>
      
      </div>

    </motion.div>
     <TrustedByFooter/>
    </>

  );
}

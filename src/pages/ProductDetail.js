import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import ThreeDViewer from "../components/ThreeDViewer";
import products from "../data/products";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <p className="p-4 text-center text-red-500 font-medium text-sm">
        Product not found
      </p>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-yellow-50 via-white to-yellow-100">
      {/* Back Button */}
      <button
        onClick={() => window.history.back()}
        className="mb-6 px-5 py-2 rounded-full bg-white border border-gray-200 shadow hover:bg-gray-100 transition text-sm text-gray-700"
      >
        Back
      </button>

      {/* Product Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl overflow-hidden border border-yellow-100"
      >
        {/* Product Image or 3D Model */}
        <div className="flex items-center justify-center bg-gradient-to-tr from-yellow-100 via-yellow-50 to-yellow-200 p-6 md:p-10 overflow-hidden">
          {/* Wrapper to center content and prevent overflow */}
          <div className="w-full max-w-md h-[250px] md:h-[320px] flex items-center justify-center">
            {product.model ? (
              <ThreeDViewer modelPath={product.model} />
            ) : (
              <img
                src={product.image}
                alt={product.name}
                className="max-h-full max-w-full object-contain"
              />
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="p-6 md:p-10 flex flex-col justify-center space-y-4">
          <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
          <p className="text-sm text-gray-600 leading-relaxed">{product.desc}</p>
          <p className="text-2xl font-semibold text-yellow-600">${product.price}</p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <motion.button
              className="bg-yellow-500 text-white px-6 py-2 rounded-full text-sm font-medium shadow hover:bg-yellow-600 transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Add to Cart
            </motion.button>
            <motion.button
              className="bg-gray-100 text-gray-700 px-6 py-2 rounded-full text-sm font-medium shadow hover:bg-gray-200 transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Add to Wishlist
            </motion.button>
          </div>

          {/* Extra Info */}
          <div className="mt-6 space-y-2 bg-gray-50 rounded-xl p-4 border border-gray-200 text-sm text-gray-700">
            <p>
              <span className="font-semibold">Category:</span> {product.category}
            </p>
            <p>
              <span className="font-semibold">Availability:</span> In Stock
            </p>
            <p>
              <span className="font-semibold">Rating:</span> 4.8/5
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

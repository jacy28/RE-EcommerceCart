import { useCart } from "../hooks/useCart";

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <div className="border rounded-lg shadow-lg p-4 flex flex-col">
      <img src={product.image} alt={product.title} className="h-40 object-contain mb-4" />
      <h2 className="font-semibold text-lg">{product.title}</h2>
      <p className="text-gray-500 mt-2">${product.price}</p>
      <button
        onClick={() => addItem(product)}
        className="mt-auto bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}

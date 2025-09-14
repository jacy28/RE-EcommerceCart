import { useCart } from "../hooks/useCart";

export default function Cart() {
  const { cart, removeItem, clearCart } = useCart();

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <li key={item.id} className="flex justify-between mb-2">
                <span>{item.title}</span>
                <div>
                  <span>${item.price}</span>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="ml-4 text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <button
            onClick={clearCart}
            className="mt-4 bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition"
          >
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
}

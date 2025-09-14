import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Navbar />
        <div className="flex flex-col md:flex-row">
          <div className="flex-1">
            <ProductList />
          </div>
          <div className="w-full md:w-1/3 bg-gray-100">
            <Cart />
          </div>
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;

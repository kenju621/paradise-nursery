import { Routes, Route, Navigate } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import Products from "./pages/Products.jsx";
import Cart from "./pages/Cart.jsx";
import Header from "./components/Header.jsx";

export default function App() {
  return (
    <div className="app-shell">
      {/* Header must appear on product + cart pages */}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/products"
          element={
            <>
              <Header />
              <Products />
            </>
          }
        />
        <Route
          path="/cart"
          element={
            <>
              <Header />
              <Cart />
            </>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

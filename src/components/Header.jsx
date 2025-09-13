import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectTotalCount } from "../store/cartSlice";

function CartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor"
        d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m10 0c-1.1 
        0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2M7.2 14h8.9a2 2 0 0 0 1.9-1.4l2.4-7.2
        A1 1 0 0 0 20.5 4H6.3l-.5-2H2v2h2l3 12h12v-2H7.9l-.7-2z"/>
    </svg>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const totalCount = useSelector(selectTotalCount);

  return (
    <header className="header">
      <div className="container header-inner">
        <div className="brand">
          <span aria-hidden="true">🌿</span>
          <span>Paradise Nursery</span>
        </div>
        <nav className="nav">
          {pathname !== "/products" && <Link to="/products">Products</Link>}
          {pathname !== "/" && <Link to="/">Home</Link>}
          {pathname !== "/cart" && <Link to="/cart">Cart</Link>}
          <Link to="/cart" className="cart-badge" aria-label={`Cart with ${totalCount} item(s)`}>
            <CartIcon />
            <span className="cart-dot">{totalCount}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

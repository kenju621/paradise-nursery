import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  selectCartRows,
  selectGrandTotal,
  selectTotalCount,
  increment,
  decrement,
  removeItem,
  clear,
} from "../store/cartSlice";

export default function Cart() {
  const dispatch = useDispatch();
  const rows = useSelector(selectCartRows);
  const grandTotal = useSelector(selectGrandTotal);
  const totalCount = useSelector(selectTotalCount);

  const handleCheckout = () => {
    alert("Checkout: Coming Soon");
  };

  return (
    <main className="container cart-wrap">
      <h2>Your Cart</h2>

      <div className="cart-meta">
        <div className="row"><strong>Total items:</strong>&nbsp;{totalCount}</div>
        <div className="row"><strong>Total cost:</strong>&nbsp;${grandTotal.toFixed(2)}</div>
        <div className="row" style={{display:"flex", gap:".5rem"}}>
          <Link to="/products" className="btn btn-outline">Continue Shopping</Link>
          <button className="btn" onClick={handleCheckout} disabled={totalCount === 0}>
            Checkout
          </button>
          {totalCount > 0 && (
            <button className="btn btn-outline" onClick={() => dispatch(clear())}>
              Clear
            </button>
          )}
        </div>
      </div>

      <section className="cart-list">
        {rows.length === 0 && (
          <p>Your cart is empty. <Link to="/products">Add some plants!</Link></p>
        )}

        {rows.map(({ plant, qty, lineTotal }) => (
          <article className="cart-item" key={plant.id}>
            <img src={plant.image} alt={plant.name} />
            <div>
              <h4>{plant.name}</h4>
              <div className="row">
                <span>Unit:</span><strong>${plant.price.toFixed(2)}</strong>
                <span style={{opacity:.6}}>|</span>
                <span>Line:</span><strong>${lineTotal.toFixed(2)}</strong>
              </div>
              <div className="qty-controls" aria-label={`Quantity controls for ${plant.name}`}>
                <button className="qty-btn" onClick={() => dispatch(decrement(plant.id))}>-</button>
                <span><strong>{qty}</strong></span>
                <button className="qty-btn" onClick={() => dispatch(increment(plant.id))}>+</button>
              </div>
            </div>
            <div style={{display:"grid", gap:".4rem"}}>
              <button className="btn btn-outline" onClick={() => dispatch(increment(plant.id))}>
                Add one
              </button>
              <button className="btn" onClick={() => dispatch(removeItem(plant.id))}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </section>

      {rows.length > 0 && (
        <div className="total-bar">
          <span>Total plants: {totalCount}</span>
          <span>Grand total: ${grandTotal.toFixed(2)}</span>
        </div>
      )}
    </main>
  );
}

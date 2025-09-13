import { useDispatch, useSelector } from "react-redux";
import { addItem, selectItems } from "../store/cartSlice";

export default function ProductCard({ plant }) {
  const dispatch = useDispatch();
  const items = useSelector(selectItems);
  const alreadyInCart = Boolean(items[plant.id]);

  return (
    <article className="card">
      <img src={plant.image} alt={plant.name} />
      <div className="card-body">
        <div className="card-title">{plant.name}</div>
        <div className="card-footer">
          <span className="price">${plant.price.toFixed(2)}</span>
          <button
            className="btn"
            onClick={() => dispatch(addItem(plant.id))}
            disabled={alreadyInCart}
            aria-disabled={alreadyInCart}
          >
            {alreadyInCart ? "Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

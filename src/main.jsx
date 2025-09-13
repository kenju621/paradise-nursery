import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

import { Provider } from "react-redux";
import { store } from "./store/store.js";
import { setFromStorage } from "./store/cartSlice.js";

const saved = (() => {
  try {
    const raw = localStorage.getItem("pn_cart");
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
})();

store.dispatch(setFromStorage(saved));

// persist
store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem("pn_cart", JSON.stringify(state.cart.items));
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>
  </React.StrictMode>
);

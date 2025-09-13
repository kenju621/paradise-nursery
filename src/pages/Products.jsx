import ProductCard from "../components/ProductCard.jsx";
import { PLANTS, CATEGORIES } from "../data/plants.js";
import { useMemo, useState } from "react";

export default function Products() {
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    if (filter === "All") return PLANTS;
    return PLANTS.filter(p => p.category === filter);
  }, [filter]);

  return (
    <main className="container" style={{ padding: "1.2rem 0 2.5rem" }}>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:".75rem"}}>
        <h2 style={{margin:0}}>Shop Plants</h2>
        <div className="row" style={{display:"flex", gap:".5rem", alignItems:"center"}}>
          <label htmlFor="cat">Category:</label>
          <select id="cat" value={filter} onChange={(e)=>setFilter(e.target.value)}>
            <option>All</option>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <section className="grid">
        {filtered.map(p => <ProductCard key={p.id} plant={p} />)}
      </section>
    </main>
  );
}

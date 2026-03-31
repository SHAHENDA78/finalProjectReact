import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { CircularProgress, Rating } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import HeadsetMicOutlinedIcon from "@mui/icons-material/HeadsetMicOutlined";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchProducts, fetchCategories, addToCart } from "../features/products/productsSlice";

const FEATURES = [
  { icon: <LocalShippingOutlinedIcon />, title: "Free Shipping", desc: "On orders over $50" },
  { icon: <VerifiedOutlinedIcon />, title: "Authentic", desc: "100% genuine products" },
  { icon: <HeadsetMicOutlinedIcon />, title: "24/7 Support", desc: "Always here for you" },
  { icon: <AutorenewIcon />, title: "Easy Returns", desc: "30-day hassle-free" },
];

const CATEGORY_EMOJI: Record<string, string> = {
  electronics: "💻", jewelery: "💎", "men's clothing": "👔", "women's clothing": "👗",
};

const Home: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items, categories, status } = useAppSelector((s) => s.products);
  const featured = items.slice(0, 4);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f0f" }}>

      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "120px 24px 80px", width: "100%" }}>
          <div className="fade-up" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 999, background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.25)", color: "#f97316", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 24 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#f97316" }} />
            New Collection 2026
          </div>

          <h1 style={{ fontSize: "clamp(52px, 8vw, 96px)", fontWeight: 800, lineHeight: 1, margin: "0 0 24px", color: "#f5f5f5" }}>
            Discover<br />
            <span style={{ background: "linear-gradient(135deg,#f97316,#fdba74)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Premium</span><br />
            Style
          </h1>

          <p style={{ fontSize: 16, color: "#888", maxWidth: 480, marginBottom: 40, lineHeight: 1.7 }}>
            Curated collections of exceptional quality. From everyday essentials to statement pieces.
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Link to="/products" style={{ textDecoration: "none" }}>
              <button style={{ display: "flex", alignItems: "center", gap: 8, padding: "14px 32px", borderRadius: 14, border: "none", background: "linear-gradient(135deg,#f97316,#ea580c)", color: "#fff", fontFamily: "Inter", fontWeight: 600, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer", boxShadow: "0 8px 12px rgba(249,115,22,0.4)" }}>
                Shop Now 
              </button>
            </Link>
            <Link to="/products" style={{ textDecoration: "none" }}>
              <button style={{ padding: "14px 32px", borderRadius: 14, background: "transparent", color: "#888", border: "1px solid #222", fontFamily: "Inter", fontWeight: 500, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer" }}>
                Browse All
              </button>
            </Link>
          </div>

          <div style={{ display: "flex", gap: 40, marginTop: 64 }}>
            {[["10K +", "Products"], ["50K +", "Customers"], ["4.9 ★", "Rating"]].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#f97316" }}>{n}</div>
                <div style={{ fontSize: 11, color: "#555", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ borderTop: "1px solid #161616", borderBottom: "1px solid #161616", padding: "40px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24 }}>
          {FEATURES.map((f) => (
            <div key={f.title} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
              <div style={{ padding: 8, borderRadius: 10, background: "rgba(249,115,22,0.1)", color: "#f97316", flexShrink: 0 }}>{f.icon}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#f5f5f5", marginBottom: 2 }}>{f.title}</div>
                <div style={{ fontSize: 12, color: "#555" }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {categories.length > 0 && (
        <section style={{ padding: "80px 24px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", margin: "0 0 8px" }}>Shop by Category</h2>
            <p style={{ color: "#666", marginBottom: 40, fontSize: 14 }}>Explore curated collections</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
              {categories.map((cat) => (
                <Link key={cat} to={`/products?category=${cat}`} style={{ textDecoration: "none" }}>
                  <div style={{ padding: "24px 20px", borderRadius: 16, background: "#161616", border: "1px solid #1f1f1f", cursor: "pointer", transition: "all 0.2s" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "#f97316"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "#1f1f1f"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; }}>
                    <div style={{ fontSize: 28, marginBottom: 8 }}>{CATEGORY_EMOJI[cat] || "🛍️"}</div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: "#f5f5f5", textTransform: "capitalize", marginBottom: 4 }}>{cat}</div>
                    <div style={{ fontSize: 11, color: "#f97316", display: "flex", alignItems: "center", gap: 4 }}>Shop now</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section style={{ padding: "80px 24px", background: "#0a0a0a" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
            <div>
              <h2 style={{ fontSize: 36, fontWeight: 800, color: "#f5f5f5", margin: "0 0 6px" }}>Featured Products</h2>
              <p style={{ color: "#666", margin: 0, fontSize: 14 }}>Handpicked just for you</p>
            </div>
            <Link to="/products" style={{ textDecoration: "none", color: "#f97316", fontSize: 13, display: "flex", alignItems: "center", gap: 4 }}>
              View All <ArrowForwardIcon sx={{ fontSize: 14 }} />
            </Link>
          </div>

          {status === "loading" ? (
            <div style={{ display: "flex", justifyContent: "center", padding: "80px 0" }}>
              <CircularProgress sx={{ color: "#f97316" }} />
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 20 }}>
              {featured.map((product, i) => (
                <div key={product.id} className="fade-up" style={{ background: "#161616", border: "1px solid #1f1f1f", borderRadius: 16, overflow: "hidden", display: "flex", flexDirection: "column", transition: "all 0.25s", animationDelay: `${i * 80}ms`, animationFillMode: "both" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 16px 48px rgba(249,115,22,0.12)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = "none"; (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; }}>
                  <div style={{ background: "#f5f5f5", height: 200, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                    <img src={product.image} alt={product.title} style={{ width: "100%", height: "100%", objectFit: "contain", padding: 20 }} />
                  </div>
                  <div style={{ padding: "16px", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                    <span style={{ fontSize: 10, fontWeight: 600, color: "#f97316", textTransform: "uppercase", letterSpacing: "0.08em", background: "rgba(249,115,22,0.1)", padding: "2px 8px", borderRadius: 6, alignSelf: "flex-start", border: "1px solid rgba(249,115,22,0.2)" }}>
                      {product.category}
                    </span>
                    <p style={{ fontSize: 13, color: "#e5e5e5", margin: 0, lineHeight: 1.5, flex: 1, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {product.title}
                    </p>
                    <Rating value={product.rating.rate} readOnly precision={0.5} size="small"
                      sx={{ "& .MuiRating-iconFilled": { color: "#f97316" }, "& .MuiRating-iconEmpty": { color: "#333" } }} />
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
                      <span style={{ fontSize: 20, fontWeight: 800, color: "#f97316" }}>${product.price.toFixed(2)}</span>
                      <button onClick={() => dispatch(addToCart(product))} style={{ padding: "6px 14px", borderRadius: 10, background: "rgba(249,115,22,0.12)", color: "#f97316", border: "1px solid rgba(249,115,22,0.3)", fontSize: 11, fontWeight: 600, fontFamily: "Inter", cursor: "pointer", letterSpacing: "0.05em", textTransform: "uppercase", transition: "all 0.15s" }}
                        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "#f97316"; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(249,115,22,0.12)"; (e.currentTarget as HTMLButtonElement).style.color = "#f97316"; }}>
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer style={{ borderTop: "1px solid #161616", padding: "24px", textAlign: "center", fontSize: 12, color: "#444" }}>
        © 2026 LUXESHOP
      </footer>
    </div>
  );
};

export default Home;
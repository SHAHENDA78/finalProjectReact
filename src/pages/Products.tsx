import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CircularProgress, Rating, Slider, FormControl, OutlinedInput, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import TuneIcon from "@mui/icons-material/Tune";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchProducts, fetchCategories, fetchByCategory, setCategory, addToCart } from "../features/products/productsSlice";

const SORTS = [
  { label: "Default",    value: "default"   },
  { label: "Price ↑",   value: "price_asc"  },
  { label: "Price ↓",   value: "price_desc" },
  { label: "Top Rated", value: "rating"     },
];

const inputSx = {
  color: "#f5f5f5",
  fontFamily: "Inter",
  fontSize: 13,
  "& fieldset": { borderColor: "#1f1f1f" },
  "&:hover fieldset": { borderColor: "#f97316" },
  "&.Mui-focused fieldset": { borderColor: "#f97316" },
  "& .MuiInputBase-input": { color: "#f5f5f5" },
};

const Products: React.FC = () => {
  const [searchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const { items, categories, status, activeCategory } = useAppSelector((s) => s.products);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    dispatch(fetchCategories());
    const urlCat = searchParams.get("category") || "all";
    dispatch(setCategory(urlCat));
    if (urlCat === "all") {
      dispatch(fetchProducts());
    } else {
      dispatch(fetchByCategory(urlCat));
    }
  }, [dispatch, searchParams]);

  useEffect(() => {
    if (items.length) {
      const max = Math.ceil(Math.max(...items.map((p) => p.price)));
      setMaxPrice(max);
      setPriceRange([0, max]);
    }
  }, [items]);

  const handleCategory = (cat: string) => {
    dispatch(setCategory(cat));
    if (cat === "all") dispatch(fetchProducts());
    else dispatch(fetchByCategory(cat));
    setSearch("");
  };

  const filtered = items
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])
    .sort((a, b) => {
      if (sortBy === "price_asc")  return a.price - b.price;
      if (sortBy === "price_desc") return b.price - a.price;
      if (sortBy === "rating")     return b.rating.rate - a.rating.rate;
      return 0;
    });

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f0f", paddingTop: 64 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 24px" }}>

        {/* Header */}
        <h1 style={{ fontSize: 42, fontWeight: 800, color: "#f5f5f5", margin: "0 0 6px" }}>Products</h1>
        <p style={{ color: "#555", marginBottom: 36, fontSize: 13 }}>
          {activeCategory === "all" ? "All collections" : activeCategory}
          {status === "idle" && ` — ${filtered.length} items`}
        </p>

        {/* Category tabs */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
          {["all", ...categories].map((cat) => (
            <button key={cat} onClick={() => handleCategory(cat)} style={{
              padding: "7px 18px", borderRadius: 999, fontSize: 12, fontWeight: 600,
              fontFamily: "Inter", letterSpacing: "0.05em", textTransform: "capitalize", cursor: "pointer",
              background: activeCategory === cat ? "linear-gradient(135deg,#f97316,#ea580c)" : "#161616",
              color: activeCategory === cat ? "#fff" : "#888",
              border: activeCategory === cat ? "none" : "1px solid #1f1f1f",
              boxShadow: activeCategory === cat ? "0 4px 14px rgba(249,115,22,0.3)" : "none",
              transition: "all 0.2s",
            }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 20, alignItems: "center" }}>
          <FormControl variant="outlined" size="small" sx={{ minWidth: 220 }}>
            <OutlinedInput
              placeholder="Search…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              startAdornment={
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#555", fontSize: 16 }} />
                </InputAdornment>
              }
              sx={inputSx}
            />
          </FormControl>

          <button
            onClick={() => setShowFilters((prev) => !prev)}
            style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "7px 14px", borderRadius: 10, fontSize: 11, fontWeight: 600,
              fontFamily: "Inter", cursor: "pointer", transition: "all 0.15s",
              background: showFilters ? "rgba(249,115,22,0.12)" : "#161616",
              color: showFilters ? "#f97316" : "#666",
              border: showFilters ? "1px solid rgba(249,115,22,0.35)" : "1px solid #1f1f1f",
            }}
          >
            <TuneIcon sx={{ fontSize: 14 }} />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </button>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {SORTS.map((o) => (
              <button key={o.value} onClick={() => setSortBy(o.value)} style={{
                padding: "7px 14px", borderRadius: 10, fontSize: 11, fontWeight: 600, fontFamily: "Inter",
                cursor: "pointer", transition: "all 0.15s",
                background: sortBy === o.value ? "rgba(249,115,22,0.12)" : "#161616",
                color: sortBy === o.value ? "#f97316" : "#666",
                border: sortBy === o.value ? "1px solid rgba(249,115,22,0.35)" : "1px solid #1f1f1f",
              }}>
                {o.label}
              </button>
            ))}
          </div>
        </div>

        {/* Price filter */}
        {showFilters && (
          <div className="fade-up" style={{ background: "#161616", border: "1px solid #1f1f1f", borderRadius: 14, padding: "20px 24px", marginBottom: 24 }}>
            <p style={{ margin: "0 0 12px", fontSize: 11, fontWeight: 600, color: "#666", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Price Range
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#f97316", minWidth: 40 }}>${priceRange[0]}</span>
              <Slider
                value={priceRange}
                onChange={(_, v) => setPriceRange(v as [number, number])}
                min={0} max={maxPrice}
                valueLabelDisplay="auto"
                valueLabelFormat={(v) => `$${v}`}
                sx={{ color: "#f97316", "& .MuiSlider-rail": { background: "#2a2a2a" } }}
              />
              <span style={{ fontSize: 13, fontWeight: 700, color: "#f97316", minWidth: 40 }}>${priceRange[1]}</span>
            </div>
          </div>
        )}

        {/* Product grid */}
        {status === "loading" ? (
          <div style={{ display: "flex", justifyContent: "center", padding: "80px 0" }}>
            <CircularProgress sx={{ color: "#f97316" }} />
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <h3 style={{ color: "#f5f5f5", margin: "0 0 8px" }}>No products found</h3>
            <p style={{ color: "#555", fontSize: 13 }}>Try adjusting your filters.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 }}>
            {filtered.map((product, i) => (
              <div
                key={product.id}
                className="fade-up"
                style={{
                  background: "#161616", border: "1px solid #1f1f1f", borderRadius: 16,
                  overflow: "hidden", display: "flex", flexDirection: "column",
                  transition: "all 0.25s", animationDelay: `${i * 40}ms`, animationFillMode: "both",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-5px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 14px 40px rgba(249,115,22,0.1)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.transform = "none";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                <div style={{ background: "#f5f5f5", height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <img src={product.image} alt={product.title} style={{ width: "100%", height: "100%", objectFit: "contain", padding: 20 }} />
                </div>

                <div style={{ padding: "14px 16px", flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                  <span style={{
                    fontSize: 10, fontWeight: 600, color: "#f97316", textTransform: "uppercase",
                    letterSpacing: "0.06em", background: "rgba(249,115,22,0.1)", padding: "2px 8px",
                    borderRadius: 6, alignSelf: "flex-start", border: "1px solid rgba(249,115,22,0.2)",
                  }}>
                    {product.category}
                  </span>

                  <p style={{
                    fontSize: 13, color: "#e5e5e5", margin: 0, flex: 1, lineHeight: 1.5,
                    display: "-webkit-box", WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical" as any, overflow: "hidden",
                  }}>
                    {product.title}
                  </p>

                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <Rating
                      value={product.rating.rate} readOnly precision={0.5} size="small"
                      sx={{ "& .MuiRating-iconFilled": { color: "#f97316" }, "& .MuiRating-iconEmpty": { color: "#333" } }}
                    />
                    <span style={{ fontSize: 11, color: "#555" }}>({product.rating.count})</span>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
                    <span style={{ fontSize: 20, fontWeight: 800, color: "#f97316" }}>${product.price.toFixed(2)}</span>
                    <button
                      onClick={() => dispatch(addToCart(product))}
                      style={{
                        padding: "6px 14px", borderRadius: 10, background: "rgba(249,115,22,0.1)",
                        color: "#f97316", border: "1px solid rgba(249,115,22,0.3)", fontSize: 11,
                        fontWeight: 600, fontFamily: "Inter", cursor: "pointer",
                        letterSpacing: "0.05em", textTransform: "uppercase", transition: "all 0.15s",
                      }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLButtonElement).style.background = "#f97316";
                        (e.currentTarget as HTMLButtonElement).style.color = "#fff";
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLButtonElement).style.background = "rgba(249,115,22,0.1)";
                        (e.currentTarget as HTMLButtonElement).style.color = "#f97316";
                      }}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
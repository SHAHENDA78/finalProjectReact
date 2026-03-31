import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { TextField, Divider, CircularProgress } from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import LockIcon from "@mui/icons-material/Lock";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { removeFromCart, updateQty, clearCart } from "../features/products/productsSlice";

const schema = z.object({
  firstName: z.string().min(2, "Required"),
  lastName:  z.string().min(2, "Required"),
  email:     z.string().email("Invalid email"),
  address:   z.string().min(5, "Required"),
  city:      z.string().min(2, "Required"),
  zip:       z.string().regex(/^\d{5}(-\d{4})?$/, "Invalid ZIP"),
  cardNumber:z.string().regex(/^\d{16}$/, "16 digits"),
  expiry:    z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "MM/YY"),
  cvv:       z.string().regex(/^\d{3,4}$/, "Invalid"),
});
type FormData = z.infer<typeof schema>;

const inputSx = {
  "& .MuiOutlinedInput-root": {
    color: "#f5f5f5", fontFamily: "Inter", fontSize: 13,
    "& fieldset": { borderColor: "#1f1f1f" },
    "&:hover fieldset": { borderColor: "#f97316" },
    "&.Mui-focused fieldset": { borderColor: "#f97316" },
  },
  "& .MuiInputLabel-root": { color: "#555", fontFamily: "Inter", fontSize: 13 },
  "& .MuiInputLabel-root.Mui-focused": { color: "#f97316" },
  "& .MuiFormHelperText-root": { fontFamily: "Inter", color: "#ef4444", fontSize: "0.7rem", margin: "3px 0 0" },
};

type Step = "cart" | "checkout" | "success";

const Cart: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const cart = useAppSelector((s) => s.products.cart);
  const [step, setStep] = useState<Step>("cart");
  const [processing, setProcessing] = useState(false);

  const subtotal = cart.reduce((a, i) => a + i.price * i.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onPlaceOrder = async () => {
    setProcessing(true);
    await new Promise((r) => setTimeout(r, 1800));
    dispatch(clearCart());
    setStep("success");
    setProcessing(false);
  };

  if (step === "success") {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0f0f0f", paddingTop: 64 }}>
        <div className="fade-up" style={{ textAlign: "center", maxWidth: 400, padding: "0 24px" }}>
          <div style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(34,197,94,0.1)", border: "2px solid rgba(34,197,94,0.35)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
            <CheckCircleOutlineIcon sx={{ color: "#22c55e", fontSize: 34 }} />
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, color: "#f5f5f5", margin: "0 0 10px" }}>Order Placed!</h1>
          <p style={{ color: "#888", marginBottom: 32, fontSize: 14, lineHeight: 1.6 }}>
            Your order has been confirmed. A confirmation email will be sent shortly.
          </p>
          <button onClick={() => navigate("/products")} style={{
            padding: "12px 32px", borderRadius: 12, border: "none",
            background: "linear-gradient(135deg,#f97316,#ea580c)", color: "#fff",
            fontFamily: "Inter", fontWeight: 600, fontSize: 13, letterSpacing: "0.08em",
            textTransform: "uppercase", cursor: "pointer", boxShadow: "0 6px 20px rgba(249,115,22,0.35)",
          }}>Continue Shopping</button>
        </div>
      </div>
    );
  }

  if (cart.length === 0 && step === "cart") {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0f0f0f", paddingTop: 64 }}>
        <div style={{ textAlign: "center", padding: "0 24px" }}>
          <div style={{ width: 80, height: 80, borderRadius: "50%", background: "#161616", border: "1px solid #1f1f1f", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
            <ShoppingBagOutlinedIcon sx={{ color: "#444", fontSize: 34 }} />
          </div>
          <h2 style={{ color: "#f5f5f5", margin: "0 0 10px", fontSize: 26, fontWeight: 700 }}>Your cart is empty</h2>
          <p style={{ color: "#555", marginBottom: 28, fontSize: 14 }}>Add some products to get started.</p>
          <Link to="/products" style={{ textDecoration: "none" }}>
            <button style={{ padding: "12px 28px", borderRadius: 12, border: "none", background: "linear-gradient(135deg,#f97316,#ea580c)", color: "#fff", fontFamily: "Inter", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
              Browse Products
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f0f", paddingTop: 64 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>

        {/* Step indicator */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40 }}>
          {["cart", "checkout"].map((s, i) => (
            <React.Fragment key={s}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{
                  width: 30, height: 30, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 700,
                  background: step === s ? "linear-gradient(135deg,#f97316,#ea580c)" : "#161616",
                  color: step === s ? "#fff" : "#555",
                  border: step === s ? "none" : "1px solid #1f1f1f",
                }}>
                  {i + 1}
                </div>
                <span style={{ fontSize: 13, fontWeight: 500, color: step === s ? "#f5f5f5" : "#444", textTransform: "capitalize" }}>
                  {s === "cart" ? "Shopping Cart" : "Checkout"}
                </span>
              </div>
              {i === 0 && <div style={{ flex: 1, height: 1, background: step === "checkout" ? "#f97316" : "#1f1f1f" }} />}
            </React.Fragment>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 32, alignItems: "flex-start" }}>

          <div>
            {step === "cart" ? (
              <>
                <h2 style={{ fontSize: 24, fontWeight: 700, color: "#f5f5f5", margin: "0 0 24px" }}>
                  Cart <span style={{ fontSize: 14, color: "#555", fontWeight: 400 }}>({cart.length} items)</span>
                </h2>

                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {cart.map((item) => (
                    <div key={item.id} style={{ display: "flex", gap: 16, padding: 16, background: "#161616", border: "1px solid #1f1f1f", borderRadius: 14 }}>
                      <div style={{ width: 72, height: 72, background: "#f5f5f5", borderRadius: 10, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <img src={item.image} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "contain", padding: 8 }} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: 13, color: "#e5e5e5", margin: "0 0 4px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.title}</p>
                        <p style={{ fontSize: 11, color: "#555", margin: "0 0 10px", textTransform: "capitalize" }}>{item.category}</p>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          {/* qty */}
                          <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#111", borderRadius: 8, padding: "4px 8px" }}>
                            <button onClick={() => dispatch(updateQty({ id: item.id, qty: item.quantity - 1 }))} style={{ background: "none", border: "none", color: "#888", cursor: "pointer", display: "flex", alignItems: "center" }}>
                              <RemoveIcon sx={{ fontSize: 14 }} />
                            </button>
                            <span style={{ fontSize: 14, fontWeight: 700, color: "#f5f5f5", minWidth: 18, textAlign: "center" }}>{item.quantity}</span>
                            <button onClick={() => dispatch(updateQty({ id: item.id, qty: item.quantity + 1 }))} style={{ background: "none", border: "none", color: "#888", cursor: "pointer", display: "flex", alignItems: "center" }}>
                              <AddIcon sx={{ fontSize: 14 }} />
                            </button>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <span style={{ fontSize: 17, fontWeight: 800, color: "#f97316" }}>${(item.price * item.quantity).toFixed(2)}</span>
                            <button onClick={() => dispatch(removeFromCart(item.id))} style={{ background: "none", border: "none", color: "#444", cursor: "pointer", display: "flex", alignItems: "center", transition: "color 0.15s" }}
                              onMouseEnter={e => (e.currentTarget.style.color = "#ef4444")}
                              onMouseLeave={e => (e.currentTarget.style.color = "#444")}>
                              <DeleteOutlineIcon sx={{ fontSize: 17 }} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
                  <Link to="/products" style={{ textDecoration: "none", color: "#666", fontSize: 13, display: "flex", alignItems: "center", gap: 4 }}>
                    <ArrowBackIcon sx={{ fontSize: 14 }} /> Continue Shopping
                  </Link>
                  <button onClick={() => dispatch(clearCart())} style={{ background: "none", border: "none", color: "#444", cursor: "pointer", fontSize: 13, fontFamily: "Inter", transition: "color 0.15s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#ef4444")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#444")}>
                    Clear Cart
                  </button>
                </div>
              </>
            ) : (
              <form onSubmit={handleSubmit(onPlaceOrder)}>
                <button type="button" onClick={() => setStep("cart")} style={{ background: "none", border: "none", color: "#666", cursor: "pointer", fontSize: 13, fontFamily: "Inter", display: "flex", alignItems: "center", gap: 4, marginBottom: 24, transition: "color 0.15s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#f97316")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#666")}>
                  <ArrowBackIcon sx={{ fontSize: 14 }} /> Back to Cart
                </button>

                <div style={{ background: "#161616", border: "1px solid #1f1f1f", borderRadius: 14, padding: 24, marginBottom: 16 }}>
                  <h3 style={{ margin: "0 0 18px", fontSize: 15, fontWeight: 600, color: "#f5f5f5" }}>Shipping Information</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <TextField label="First Name" size="small" {...register("firstName")} error={!!errors.firstName} helperText={errors.firstName?.message} sx={inputSx} fullWidth />
                    <TextField label="Last Name" size="small" {...register("lastName")} error={!!errors.lastName} helperText={errors.lastName?.message} sx={inputSx} fullWidth />
                    <TextField label="Email" size="small" {...register("email")} error={!!errors.email} helperText={errors.email?.message} sx={inputSx} fullWidth style={{ gridColumn: "1 / -1" }} />
                    <TextField label="Address" size="small" {...register("address")} error={!!errors.address} helperText={errors.address?.message} sx={inputSx} fullWidth style={{ gridColumn: "1 / -1" }} />
                    <TextField label="City" size="small" {...register("city")} error={!!errors.city} helperText={errors.city?.message} sx={inputSx} fullWidth />
                    <TextField label="ZIP Code" size="small" {...register("zip")} error={!!errors.zip} helperText={errors.zip?.message} sx={inputSx} fullWidth />
                  </div>
                </div>

                <div style={{ background: "#161616", border: "1px solid #1f1f1f", borderRadius: 14, padding: 24 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
                    <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "#f5f5f5" }}>Payment</h3>
                    <LockIcon sx={{ fontSize: 14, color: "#22c55e" }} />
                    <span style={{ fontSize: 11, color: "#22c55e" }}>Secure</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <TextField label="Card Number" size="small" {...register("cardNumber")} error={!!errors.cardNumber} helperText={errors.cardNumber?.message} inputProps={{ maxLength: 16 }} sx={inputSx} fullWidth style={{ gridColumn: "1 / -1" }} />
                    <TextField label="Expiry MM/YY" size="small" {...register("expiry")} error={!!errors.expiry} helperText={errors.expiry?.message} sx={inputSx} fullWidth />
                    <TextField label="CVV" size="small" {...register("cvv")} error={!!errors.cvv} helperText={errors.cvv?.message} inputProps={{ maxLength: 4 }} sx={inputSx} fullWidth />
                  </div>
                </div>

                <button type="submit" disabled={processing} style={{
                  marginTop: 20, width: "100%", padding: "14px", borderRadius: 12, border: "none",
                  background: processing ? "#1a1a1a" : "linear-gradient(135deg,#f97316,#ea580c)",
                  color: processing ? "#444" : "#fff",
                  fontFamily: "Inter", fontWeight: 600, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase",
                  cursor: processing ? "not-allowed" : "pointer",
                  boxShadow: processing ? "none" : "0 6px 20px rgba(249,115,22,0.35)",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                }}>
                  {processing ? <CircularProgress size={16} sx={{ color: "#f97316" }} /> : `Place Order — $${total.toFixed(2)}`}
                </button>
              </form>
            )}
          </div>

          <div style={{ position: "sticky", top: 80 }}>
            <div style={{ background: "#161616", border: "1px solid #1f1f1f", borderRadius: 16, padding: 24 }}>
              <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, color: "#f5f5f5" }}>Order Summary</h3>

              <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 180, overflowY: "auto", marginBottom: 16 }}>
                {cart.map((item) => (
                  <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, background: "#f5f5f5", borderRadius: 8, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <img src={item.image} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "contain", padding: 4 }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 11, color: "#ccc", margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.title}</p>
                      <p style={{ fontSize: 11, color: "#555", margin: 0 }}>× {item.quantity}</p>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#f97316" }}>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <Divider sx={{ borderColor: "#1f1f1f", mb: 2 }} />

              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
                {[["Subtotal", `$${subtotal.toFixed(2)}`], ["Shipping", shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`], ["Tax (8%)", `$${tax.toFixed(2)}`]].map(([l, v]) => (
                  <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                    <span style={{ color: "#555" }}>{l}</span>
                    <span style={{ color: v === "FREE" ? "#22c55e" : "#ccc" }}>{v}</span>
                  </div>
                ))}
              </div>

              <Divider sx={{ borderColor: "#1f1f1f", mb: 2 }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <span style={{ fontWeight: 700, color: "#f5f5f5", fontSize: 15 }}>Total</span>
                <span style={{ fontWeight: 800, color: "#f97316", fontSize: 22 }}>${total.toFixed(2)}</span>
              </div>

              {step === "cart" && (
                <button onClick={() => setStep("checkout")} style={{
                  width: "100%", padding: "12px", borderRadius: 12, border: "none",
                  background: "linear-gradient(135deg,#f97316,#ea580c)", color: "#fff",
                  fontFamily: "Inter", fontWeight: 600, fontSize: 13, letterSpacing: "0.08em",
                  textTransform: "uppercase", cursor: "pointer", boxShadow: "0 6px 20px rgba(249,115,22,0.3)",
                }}>
                  Proceed to Checkout
                </button>
              )}

              {shipping > 0 && (
                <p style={{ textAlign: "center", fontSize: 11, color: "#444", marginTop: 10 }}>
                  Add ${(50 - subtotal).toFixed(2)} more for free shipping
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
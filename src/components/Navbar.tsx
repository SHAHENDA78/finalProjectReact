import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Badge, IconButton, Drawer, List, ListItemButton, ListItemText, Divider } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import CloseIcon from "@mui/icons-material/Close";
import { useAppSelector, useAppDispatch } from "../app/hooks";
import { logout } from "../features/products/productsSlice";

const NAV = [
  { label: "Home", path: "/" },
  { label: "Products", path: "/products" },
  { label: "Cart", path: "/cart" },
];

const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector((s) =>
    s.products.cart.reduce((a, i) => a + i.quantity, 0)
  );
  const { isAuthenticated, userEmail } = useAppSelector((s) => s.products);
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const linkStyle = (path: string): React.CSSProperties => ({
    color: pathname === path ? "#f97316" : "#a3a3a3",
    textDecoration: "none",
    fontSize: 13,
    fontWeight: 500,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    transition: "color 0.2s",
  });

  return (
    <>
      <nav
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 24px", height: 64,
          background: "rgba(15,15,15,0.9)", backdropFilter: "blur(12px)",
          borderBottom: "1px solid #1f1f1f",
        }}
      >
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ fontWeight: 800, fontSize: 20, color: "#f97316" }}>LUXE</span>
          <span style={{ fontWeight: 300, fontSize: 20, color: "#f5f5f5" }}>SHOP</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {NAV.map((n) => (
            <Link key={n.path} to={n.path} style={linkStyle(n.path)}>{n.label}</Link>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {isAuthenticated && (
            <span className="hidden md:block" style={{ fontSize: 12, color: "#555", marginRight: 4 }}>
              {userEmail}
            </span>
          )}
          <Link to="/cart">
            <IconButton sx={{ color: "#f5f5f5" }}>
              <Badge badgeContent={cartCount} color="warning">
                <ShoppingCartIcon fontSize="small" />
              </Badge>
            </IconButton>
          </Link>
          {isAuthenticated && (
            <IconButton onClick={handleLogout} title="Logout"
              sx={{ color: "#555", "&:hover": { color: "#f97316" } }}>
              <LogoutIcon fontSize="small" />
            </IconButton>
          )}
          <IconButton onClick={() => setOpen(true)} sx={{ color: "#f5f5f5", display: { md: "none" } }}>
            <MenuIcon />
          </IconButton>
        </div>
      </nav>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}
        PaperProps={{ sx: { background: "#111", width: 240 } }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 16px 8px" }}>
          <span style={{ fontWeight: 700, color: "#f97316" }}>Menu</span>
          <IconButton onClick={() => setOpen(false)} sx={{ color: "#f5f5f5" }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </div>
        <Divider sx={{ borderColor: "#1f1f1f" }} />
        <List dense>
          {NAV.map((n) => (
            <ListItemButton key={n.path} component={Link} to={n.path}
              onClick={() => setOpen(false)}
              sx={{ color: pathname === n.path ? "#f97316" : "#a3a3a3" }}>
              <ListItemText primary={n.label}
                primaryTypographyProps={{ fontSize: 13, fontFamily: "Inter", letterSpacing: "0.08em", textTransform: "uppercase" }} />
            </ListItemButton>
          ))}
          {isAuthenticated && (
            <ListItemButton onClick={handleLogout} sx={{ color: "#555" }}>
              <ListItemText primary="Logout"
                primaryTypographyProps={{ fontSize: 13, fontFamily: "Inter" }} />
            </ListItemButton>
          )}
        </List>
      </Drawer>
    </>
  );
};

export default Navbar;
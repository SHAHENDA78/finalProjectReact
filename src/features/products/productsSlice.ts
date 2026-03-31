// import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
// import axios from "axios";
// import type { CartItem, Product, ProductsState } from "./types";

// const API = "https://fakestoreapi.com";


// export const fetchProducts = createAsyncThunk("products/fetchAll", async () => {
//   const res = await axios.get<Product[]>(`${API}/products`);
//   return res.data;
// });

// export const fetchByCategory = createAsyncThunk(
//   "products/fetchByCategory",
//   async (category: string) => {
//     const res = await axios.get<Product[]>(`${API}/products/category/${category}`);
//     return res.data;
//   }
// );

// export const fetchCategories = createAsyncThunk("products/fetchCategories", async () => {
//   const res = await axios.get<string[]>(`${API}/products/categories`);
//   return res.data;
// });

// export const loginUser = createAsyncThunk(
//   "products/login",
//   async ({ username, password }: { username: string; password: string }, { rejectWithValue }) => {
//     try {
//       const res = await axios.post<{ token: string }>(`${API}/auth/login`, { username, password });
//       return { token: res.data.token, email: username };
//     } catch {
//       return rejectWithValue("Invalid credentials. Try: mor_2314 / 83r5^_");
//     }
//   }
// );

// const savedCart = (): CartItem[] => {
//   try { return JSON.parse(localStorage.getItem("cart") || "[]"); } catch { return []; }
// };
// const savedAuth = (): { isAuthenticated: boolean; userEmail: string } => {
//   try {
//     const u = JSON.parse(localStorage.getItem("user") || "null");
//     return u ? { isAuthenticated: true, userEmail: u.email } : { isAuthenticated: false, userEmail: "" };
//   } catch { return { isAuthenticated: false, userEmail: "" }; }
// };

// const initialState: ProductsState = {
//   items: [],
//   categories: [],
//   cart: savedCart(),
//   status: "idle",
//   activeCategory: "all",
//   ...savedAuth(),
// };

// const productsSlice = createSlice({
//   name: "products",
//   initialState,
//   reducers: {
//     setCategory(state, action: PayloadAction<string>) {
//       state.activeCategory = action.payload;
//     },
//     addToCart(state, action: PayloadAction<Product>) {
//       const existing = state.cart.find((i) => i.id === action.payload.id);
//       if (existing) {
//         existing.quantity += 1;
//       } else {
//         state.cart.push({ ...action.payload, quantity: 1 });
//       }
//       localStorage.setItem("cart", JSON.stringify(state.cart));
//     },
//     removeFromCart(state, action: PayloadAction<number>) {
//       state.cart = state.cart.filter((i) => i.id !== action.payload);
//       localStorage.setItem("cart", JSON.stringify(state.cart));
//     },
//     updateQty(state, action: PayloadAction<{ id: number; qty: number }>) {
//       const item = state.cart.find((i) => i.id === action.payload.id);
//       if (item) {
//         item.quantity = action.payload.qty;
//         if (item.quantity <= 0)
//           state.cart = state.cart.filter((i) => i.id !== action.payload.id);
//       }
//       localStorage.setItem("cart", JSON.stringify(state.cart));
//     },
//     clearCart(state) {
//       state.cart = [];
//       localStorage.removeItem("cart");
//     },
//     logout(state) {
//       state.isAuthenticated = false;
//       state.userEmail = "";
//       localStorage.removeItem("user");
//       localStorage.removeItem("token");
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchProducts.pending, (state) => { state.status = "loading"; })
//       .addCase(fetchProducts.fulfilled, (state, action) => {
//         state.status = "idle";
//         state.items = action.payload;
//       })
//       .addCase(fetchByCategory.pending, (state) => { state.status = "loading"; })
//       .addCase(fetchByCategory.fulfilled, (state, action) => {
//         state.status = "idle";
//         state.items = action.payload;
//       })
//       .addCase(fetchCategories.fulfilled, (state, action) => {
//         state.categories = action.payload;
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.isAuthenticated = true;
//         state.userEmail = action.payload.email;
//         localStorage.setItem("user", JSON.stringify({ email: action.payload.email }));
//         localStorage.setItem("token", action.payload.token);
//       });
//   },
// });

// export const { setCategory, addToCart, removeFromCart, updateQty, clearCart, logout } =
//   productsSlice.actions;

// export default productsSlice.reducer;












import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";
import type { CartItem, Product, ProductsState } from "./types";

const API = "https://fakestoreapi.com";

type LoginResponse = { token: string };
type LoginSuccess = { token: string; email: string };
type ApiError = { message?: string };

export const fetchProducts = createAsyncThunk("products/fetchAll", async () => {
  const res = await axios.get<Product[]>(`${API}/products`);
  return res.data;
});

export const fetchByCategory = createAsyncThunk(
  "products/fetchByCategory",
  async (category: string) => {
    const res = await axios.get<Product[]>(`${API}/products/category/${category}`);
    return res.data;
  }
);

export const fetchCategories = createAsyncThunk("products/fetchCategories", async () => {
  const res = await axios.get<string[]>(`${API}/products/categories`);
  return res.data;
});

export const loginUser = createAsyncThunk<
  LoginSuccess,
  { username: string; password: string },
  { rejectValue: string }
>("products/login", async ({ username, password }, { rejectWithValue }) => {
  try {
    const res = await axios.post<LoginResponse>(`${API}/auth/login`, {
      username,
      password,
    });

    return { token: res.data.token, email: username };
  } catch (error) {
    const err = error as AxiosError<ApiError>;
    const message =
      err.response?.data?.message ||
      err.message ||
      "Invalid credentials. Try: mor_2314 / 83r5^_";

    return rejectWithValue(message);
  }
});

const savedCart = (): CartItem[] => {
  try {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  } catch {
    return [];
  }
};

const savedAuth = (): { isAuthenticated: boolean; userEmail: string } => {
  try {
    const u = JSON.parse(localStorage.getItem("user") || "null");
    return u
      ? { isAuthenticated: true, userEmail: u.email }
      : { isAuthenticated: false, userEmail: "" };
  } catch {
    return { isAuthenticated: false, userEmail: "" };
  }
};

const initialState: ProductsState = {
  items: [],
  categories: [],
  cart: savedCart(),
  status: "idle",
  activeCategory: "all",
  ...savedAuth(),
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<string>) {
      state.activeCategory = action.payload;
    },
    addToCart(state, action: PayloadAction<Product>) {
      const existing = state.cart.find((i) => i.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
      localStorage.setItem("cart", JSON.stringify(state.cart));
    },
    removeFromCart(state, action: PayloadAction<number>) {
      state.cart = state.cart.filter((i) => i.id !== action.payload);
      localStorage.setItem("cart", JSON.stringify(state.cart));
    },
    updateQty(state, action: PayloadAction<{ id: number; qty: number }>) {
      const item = state.cart.find((i) => i.id === action.payload.id);
      if (item) {
        item.quantity = action.payload.qty;
        if (item.quantity <= 0) {
          state.cart = state.cart.filter((i) => i.id !== action.payload.id);
        }
      }
      localStorage.setItem("cart", JSON.stringify(state.cart));
    },
    clearCart(state) {
      state.cart = [];
      localStorage.removeItem("cart");
    },
    logout(state) {
      state.isAuthenticated = false;
      state.userEmail = "";
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "idle";
        state.items = action.payload;
      })
      .addCase(fetchByCategory.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchByCategory.fulfilled, (state, action) => {
        state.status = "idle";
        state.items = action.payload;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isAuthenticated = true;
        state.userEmail = action.payload.email;
        localStorage.setItem("user", JSON.stringify({ email: action.payload.email }));
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(loginUser.rejected, (state) => {
        state.isAuthenticated = false;
      });
  },
});

export const {
  setCategory,
  addToCart,
  removeFromCart,
  updateQty,
  clearCart,
  logout,
} = productsSlice.actions;

export default productsSlice.reducer;
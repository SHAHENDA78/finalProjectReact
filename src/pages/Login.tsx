// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";
// import { TextField, CircularProgress, InputAdornment, IconButton, Alert } from "@mui/material";
// import Visibility from "@mui/icons-material/Visibility";
// import VisibilityOff from "@mui/icons-material/VisibilityOff";
// import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
// import { useNavigate, useLocation } from "react-router-dom";
// import { useAppDispatch } from "../app/hooks";
// import { loginUser } from "../features/products/productsSlice";

// const schema = z.object({
//   username: z.string().min(3, "At least 3 characters"),
//   password: z.string().min(6, "At least 6 characters"),
// });
// type FormData = z.infer<typeof schema>;

// const inputSx = {
//   "& .MuiOutlinedInput-root": {
//     color: "#f5f5f5", fontFamily: "Inter",
//     "& fieldset": { borderColor: "#2a2a2a" },
//     "&:hover fieldset": { borderColor: "#f97316" },
//     "&.Mui-focused fieldset": { borderColor: "#f97316" },
//   },
//   "& .MuiInputLabel-root": { color: "#666", fontFamily: "Inter" },
//   "& .MuiInputLabel-root.Mui-focused": { color: "#f97316" },
//   "& .MuiFormHelperText-root": { fontFamily: "Inter", color: "#ef4444", fontSize: "0.72rem" },
// };

// const Login: React.FC = () => {
//   const dispatch = useAppDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const from = (location.state as any)?.from?.pathname || "/";

//   const [showPwd, setShowPwd] = useState(false);
//   const [apiError, setApiError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
//     resolver: zodResolver(schema),
//   });

//   const onSubmit = async (data: FormData) => {
//     setLoading(true);
//     setApiError("");
//     const result = await dispatch(loginUser({ username: data.username, password: data.password }));
//     setLoading(false);
//     if (loginUser.fulfilled.match(result)) {
//       navigate(from, { replace: true });
//     } else {
//       setApiError(result.payload as string);
//     }
//   };

//   return (
//     <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0f0f0f", position: "relative", overflow: "hidden" }}>
//       <div style={{ position: "absolute", width: 500, height: 500, top: -150, right: -150, borderRadius: "50%", background: "radial-gradient(circle, rgba(249,115,22,0.09) 0%, transparent 70%)", pointerEvents: "none" }} />
//       <div style={{ position: "absolute", width: 350, height: 350, bottom: -100, left: -100, borderRadius: "50%", background: "radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

//       <div className="fade-up" style={{ width: "100%", maxWidth: 420, margin: "0 16px", background: "#161616", border: "1px solid #222", borderRadius: 24, padding: 40, boxShadow: "0 32px 64px rgba(0,0,0,0.6)" }}>

//         <div style={{ textAlign: "center", marginBottom: 32 }}>
//           <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.25)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
//             <LockOutlinedIcon sx={{ color: "#f97316", fontSize: 24 }} />
//           </div>
//           <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, color: "#f5f5f5" }}>Welcome back</h1>
//           <p style={{ margin: "6px 0 0", fontSize: 13, color: "#666" }}>Sign in to your account</p>
//         </div>

//         <div style={{ background: "rgba(249,115,22,0.07)", border: "1px solid rgba(249,115,22,0.2)", borderRadius: 10, padding: "10px 14px", marginBottom: 24, fontSize: 12, color: "#888", lineHeight: 1.6 }}>
//           <span style={{ color: "#f97316", fontWeight: 600 }}>Demo: </span>
//           username <code style={{ color: "#ccc" }}>mor_2314</code> &nbsp;·&nbsp; password <code style={{ color: "#ccc" }}>83r5^_</code>
//         </div>

//         {apiError && (
//           <Alert severity="error" sx={{ mb: 2.5, background: "rgba(239,68,68,0.08)", color: "#fca5a5", fontFamily: "Inter", fontSize: 13, border: "1px solid rgba(239,68,68,0.25)", borderRadius: 2 }}>
//             {apiError}
//           </Alert>
//         )}

//         <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
//           <TextField label="Username" variant="outlined" size="small" fullWidth
//             {...register("username")} error={!!errors.username} helperText={errors.username?.message} sx={inputSx} />

//           <TextField label="Password" variant="outlined" size="small" fullWidth
//             type={showPwd ? "text" : "password"}
//             {...register("password")} error={!!errors.password} helperText={errors.password?.message}
//             InputProps={{
//               endAdornment: (
//                 <InputAdornment position="end">
//                   <IconButton onClick={() => setShowPwd(!showPwd)} edge="end" size="small" sx={{ color: "#555" }}>
//                     {showPwd ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
//                   </IconButton>
//                 </InputAdornment>
//               ),
//             }}
//             sx={inputSx}
//           />

//           <button type="submit" disabled={loading} style={{
//             marginTop: 8, width: "100%", padding: "12px", borderRadius: 12, border: "none",
//             background: loading ? "#1f1f1f" : "linear-gradient(135deg, #f97316, #ea580c)",
//             color: loading ? "#444" : "#fff", cursor: loading ? "not-allowed" : "pointer",
//             fontFamily: "Inter", fontWeight: 600, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase",
//             boxShadow: loading ? "none" : "0 6px 20px rgba(249,115,22,0.35)",
//             display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
//           }}>
//             {loading ? <CircularProgress size={16} sx={{ color: "#f97316" }} /> : "Sign In"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;







import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  TextField,
  CircularProgress,
  InputAdornment,
  IconButton,
  Alert,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useNavigate, useLocation } from "react-router-dom";
import { useAppDispatch } from "../app/hooks";
import { loginUser } from "../features/products/productsSlice";

const schema = z.object({
  username: z.string().min(3, "At least 3 characters"),
  password: z.string().min(6, "At least 6 characters"),
});

type FormData = z.infer<typeof schema>;

const inputSx = {
  "& .MuiOutlinedInput-root": {
    color: "#f5f5f5",
    fontFamily: "Inter",
    "& fieldset": { borderColor: "#2a2a2a" },
    "&:hover fieldset": { borderColor: "#f97316" },
    "&.Mui-focused fieldset": { borderColor: "#f97316" },
  },
  "& .MuiInputLabel-root": { color: "#666", fontFamily: "Inter" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#f97316" },
  "& .MuiFormHelperText-root": {
    fontFamily: "Inter",
    color: "#ef4444",
    fontSize: "0.72rem",
  },
};

const Login: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname || "/";

  const [showPwd, setShowPwd] = useState(false);
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setApiError("");

    const result = await dispatch(
      loginUser({ username: data.username, password: data.password })
    );

    setLoading(false);

    if (loginUser.fulfilled.match(result)) {
      navigate(from, { replace: true });
    } else {
      setApiError((result.payload as string) || "Login failed");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0f0f0f",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          top: -150,
          right: -150,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(249,115,22,0.09) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 350,
          height: 350,
          bottom: -100,
          left: -100,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        className="fade-up"
        style={{
          width: "100%",
          maxWidth: 420,
          margin: "0 16px",
          background: "#161616",
          border: "1px solid #222",
          borderRadius: 24,
          padding: 40,
          boxShadow: "0 32px 64px rgba(0,0,0,0.6)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "rgba(249,115,22,0.1)",
              border: "1px solid rgba(249,115,22,0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px",
            }}
          >
            <LockOutlinedIcon sx={{ color: "#f97316", fontSize: 24 }} />
          </div>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700, color: "#f5f5f5" }}>
            Welcome back
          </h1>
          <p style={{ margin: "6px 0 0", fontSize: 13, color: "#666" }}>
            Sign in to your account
          </p>
        </div>

        <div
          style={{
            background: "rgba(249,115,22,0.07)",
            border: "1px solid rgba(249,115,22,0.2)",
            borderRadius: 10,
            padding: "10px 14px",
            marginBottom: 24,
            fontSize: 12,
            color: "#888",
            lineHeight: 1.6,
          }}
        >
          <span style={{ color: "#f97316", fontWeight: 600 }}>Demo: </span>
          username <code style={{ color: "#ccc" }}>mor_2314</code> &nbsp;·&nbsp;
          password <code style={{ color: "#ccc" }}>83r5^_</code>
        </div>

        {apiError && (
          <Alert
            severity="error"
            sx={{
              mb: 2.5,
              background: "rgba(239,68,68,0.08)",
              color: "#fca5a5",
              fontFamily: "Inter",
              fontSize: 13,
              border: "1px solid rgba(239,68,68,0.25)",
              borderRadius: 2,
            }}
          >
            {apiError}
          </Alert>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
        >
          <TextField
            label="Username"
            variant="outlined"
            size="small"
            fullWidth
            {...register("username")}
            error={!!errors.username}
            helperText={errors.username?.message}
            sx={inputSx}
          />

          <TextField
            label="Password"
            variant="outlined"
            size="small"
            fullWidth
            type={showPwd ? "text" : "password"}
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    type="button"
                    onClick={() => setShowPwd(!showPwd)}
                    edge="end"
                    size="small"
                    sx={{ color: "#555" }}
                  >
                    {showPwd ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={inputSx}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: 8,
              width: "100%",
              padding: "12px",
              borderRadius: 12,
              border: "none",
              background: loading
                ? "#1f1f1f"
                : "linear-gradient(135deg, #f97316, #ea580c)",
              color: loading ? "#444" : "#fff",
              cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "Inter",
              fontWeight: 600,
              fontSize: 13,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              boxShadow: loading ? "none" : "0 6px 20px rgba(249,115,22,0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            {loading ? <CircularProgress size={16} sx={{ color: "#f97316" }} /> : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
import { createSlice } from "@reduxjs/toolkit";
import { jwtDecode } from "jwt-decode";
import { login, Regerster, logout, GetUser } from "./AuthActions";

// Helper function to safely decode token and extract data
const getInitialAuthState = () => {
  const token = localStorage.getItem("authToken");

  if (token) {
    try {
      const decoded = jwtDecode(token);
      const role =
        decoded["role"] ||
        decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
      const userId = decoded["userId"] || decoded["sub"] || decoded["nameid"];
      const major = decoded["Major"] || decoded["major"] || null;

      console.log("🔄 Redux Store Initializing from localStorage:", {
        hasToken: true,
        role,
        userId,
        major,
        decodedToken: decoded,
      });

      return {
        userId: userId || null,
        role: role || null,
        major: major,
        token: token,
        user: null,
        authLoading: false,
        error: null,
        status: "idle",
      };
    } catch (error) {
      console.error("❌ Failed to decode token from localStorage:", error);
      // Token is invalid, clear it
      localStorage.removeItem("authToken");
      return {
        userId: null,
        role: null,
        major: null,
        token: null,
        authLoading: false,
        error: null,
        status: "idle",
      };
    }
  }

  console.log("🔄 Redux Store Initializing - No token found");
  return {
    userId: null,
    role: null,
    major: null,
    token: null,
    user: null,
    authLoading: false,
    error: null,
    status: "idle",
  };
};

const checkIsAdmin = (role) => {
  if (!role) return false;

  if (Array.isArray(role)) {
    // If it's a list like ["Admin", "Student"], check if "Admin" is inside
    return role.includes("Admin") || role.includes("admin");
  } else {
    // If it's a single string, check directly
    return role === "Admin" || role === "admin";
  }
};

const initialState = getInitialAuthState();

export const AuthSlice = createSlice({
  name: "auth",
  initialState: initialState,

  extraReducers: (builder) => {
    builder
      .addCase(GetUser.rejected, (state) => {
        state.token = null;
        state.authLoading = false;
        state.isAdmin = false;
        state.user = null;
        state.userId = null;
      })
      .addCase(GetUser.pending, (state) => {
        state.authLoading = true;
      })
      .addCase(GetUser.fulfilled, (state, action) => {
        state.authLoading = false;
        state.user = action.payload;
        state.userId = action.payload.id;
        state.isAdmin = checkIsAdmin(state.role);
      })
      .addCase(login.rejected, (state) => {
        state.token = null;
        state.authLoading = false;
        state.userId = null;
        state.isAdmin = false;
      })
      .addCase(login.pending, (state) => {
        state.authLoading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.authLoading = false;
        state.userId = action.payload.user.id;
        state.token = action?.payload?.token;
        const decoded = jwtDecode(action?.payload?.token);
        const role = decoded[`role`];
        const major = decoded["Major"] || decoded["major"] || null;
        state.role = role;
        state.major = major;
        state.user = action.payload.user;
        state.isAdmin = checkIsAdmin(role)
      })
      .addCase(Regerster.rejected, (state) => {
        state.token = null;
        state.authLoading = false;
        state.isAdmin = false;
        state.userId = null;
      })
      .addCase(Regerster.pending, (state) => {
        state.authLoading = true;
      })
      .addCase(Regerster.fulfilled, (state, action) => {
        state.authLoading = false;
        state.userId = action.payload.userId;
        state.token = action.payload.token;
      })
      .addCase(logout.rejected, (state) => {
        state.token = null;
        state.authLoading = false;
        state.isAdmin = false;
        state.userId = null;
      })
      .addCase(logout.pending, (state) => {
        state.authLoading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.authLoading = false;
        state.token = null;
        state.authLoading = false;
        state.userId = null;
      });
  },
});

export default AuthSlice.reducer;

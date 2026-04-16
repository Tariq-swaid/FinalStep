import "./App.css";
import AppRoute from "./routes/routers/AppRoute";
import { QueryClient, QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import ToastProvider from "./components/ToastProvider";
import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setTheme } from "./store/Themestore";
import { GetUser } from "./store/AuthActions";
import { initializeConnection, stopConnection } from "./store/SingLRActions";
import { toast } from "react-toastify";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useLanguage } from "./hooks/useLanguage";

// Create queryClient outside component to avoid recreation
const queryClient = new QueryClient();

function AppContent() {
  const dispatch = useDispatch();
  const token = localStorage.getItem("authToken");
  const { userId } = useSelector(state => state.auth);
  const { t } = useLanguage();
  const signalRInitialized = useRef(false);

  useEffect(() => {
    const fetchUser = async () => {
      if (token) {
        await dispatch(GetUser(token));
      }
    };

    fetchUser();
  }, [token, dispatch]);

  useEffect(() => {
    const getInitialTheme = () => {
      const savedTheme = localStorage.getItem("theme");
      const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      return savedTheme || (systemPrefersDark ? "dark" : "light");
    };
    const initTheme = getInitialTheme();
    dispatch(setTheme(initTheme));
  }, [dispatch]);

  // Initialize SignalR connection when token is available
  // Pass queryClient and t for centralized notification handling
  useEffect(() => {
    // Prevent double initialization in React StrictMode
    if (token && userId && !signalRInitialized.current) {
      signalRInitialized.current = true;
      console.log("[SignalR] Initializing connection for user:", userId);
      dispatch(initializeConnection({ token, queryClient, t })).then(result => {
        if (result.type === initializeConnection.rejected.type) {
          console.error("[SignalR] Failed to initialize connection:", result.payload);
          signalRInitialized.current = false; // Allow retry on failure
          toast.error("Failed to establish real-time notifications connection");
        } else if (!result.payload?.skipped) {
          console.log("[SignalR] Connection initialized successfully");
        }
      }).catch(error => {
        console.error("[SignalR] Unexpected error during initialization:", error);
        signalRInitialized.current = false;
      });
    }

    // Cleanup on unmount or when user logs out
    return () => {
      if (!token && signalRInitialized.current) {
        signalRInitialized.current = false;
        dispatch(stopConnection());
      }
    };
  }, [token, userId, dispatch, t]);

  return <AppRoute />;
}

function App() {
  return (
    <>
      <ToastProvider>
        <QueryClientProvider client={queryClient}>
          <ReactQueryDevtools initialIsOpen={false} />
          <AppContent />
        </QueryClientProvider>
      </ToastProvider>
    </>
  );
}

export default App;

import { createAsyncThunk } from "@reduxjs/toolkit";
import * as signalR from '@microsoft/signalr';
import { resetConnection, addNotification } from "./SignLRStore";
import apiEndpoint from "../services/api/apiEndpoints";
import { onTokenRefreshed } from "../services/api/apiClint";
import { toast } from "react-toastify";

let connection = null;
let notificationSound = null;
let unsubscribeTokenRefresh = null;
let isInitializing = false; // Guard against concurrent initialization

// Preload notification sound
const loadNotificationSound = async () => {
    if (!notificationSound) {
        try {
            const { default: soundUrl } = await import('../assets/Sounds/notification-sound.mp3');
            notificationSound = new Audio(soundUrl);
            notificationSound.volume = 0.3;
        } catch (e) {
            console.warn("[SignalR] Could not load notification sound:", e);
        }
    }
};

// Play notification sound
const playNotificationSound = () => {
    if (notificationSound) {
        notificationSound.currentTime = 0;
        notificationSound.play().catch(() => { });
    }
};

export const initializeConnection = createAsyncThunk(
    'signalr/initialize',
    async ({ token, queryClient, t }, { rejectWithValue, dispatch }) => {
        // Guard against concurrent initialization (React StrictMode/double render)
        if (isInitializing) {
            console.log("[SignalR] Already initializing, skipping duplicate call");
            return { connected: false, skipped: true };
        }
        
        // Skip if already connected
        if (connection && connection.state === signalR.HubConnectionState.Connected) {
            console.log("[SignalR] Already connected, skipping initialization");
            return { connected: true, skipped: true };
        }
        
        isInitializing = true;
        
        try {
            // Clean up previous connection if exists
            if (connection) {
                try {
                    await connection.stop();
                } catch (e) {
                    // Ignore stop errors
                }
                connection = null;
            }

            // Unsubscribe from previous token refresh listener
            if (unsubscribeTokenRefresh) {
                unsubscribeTokenRefresh();
            }

            // Preload notification sound
            await loadNotificationSound();

            connection = new signalR.HubConnectionBuilder()
                .withUrl(apiEndpoint.signalR.notificationHub, {
                    accessTokenFactory: () => localStorage.getItem("authToken") || token,
                    skipNegotiation: true,
                    transport: signalR.HttpTransportType.WebSockets
                })
                .configureLogging(signalR.LogLevel.Information)
                .withAutomaticReconnect({
                    nextRetryDelayInMilliseconds: (retryContext) => {
                        if (retryContext.previousRetryCount >= 5) {
                            return null; // Stop retrying after 5 attempts
                        }
                        return Math.min(1000 * Math.pow(2, retryContext.previousRetryCount), 10000);
                    }
                })
                .build();

            // Set up event handlers
            connection.onclose((error) => {
                console.warn("[SignalR] Connection closed:", error);
                dispatch(stopConnection(error));
            });

            connection.onreconnected((connectionId) => {
                console.log("[SignalR] Reconnected with connectionId:", connectionId);
            });

            connection.onreconnecting((error) => {
                console.log("[SignalR] Attempting to reconnect:", error);
            });

            // Centralized notification handler
            connection.on("ReceiveNotification", (notification) => {
                console.log("[SignalR] Notification received:", notification);

                // Dispatch to Redux store
                dispatch(addNotification(notification));

                // Update React Query cache if queryClient is provided
                if (queryClient) {
                    queryClient.setQueryData(["Notification"], (prev) => {
                        if (!prev) return [notification];
                        // Deduplicate by id
                        if (prev.some((n) => n.id === notification.id || n.id === notification.relatedId)) {
                            return prev;
                        }
                        return [
                            {
                                id: notification.id || notification.relatedId,
                                type: notification.type || notification.title,
                                message: notification.message,
                                senderName: notification.senderName,
                                time: t ? t("notifications.now") : "Just now",
                                createdAt: notification.createdAt || new Date().toISOString(),
                                isRead: false,
                            },
                            ...prev,
                        ];
                    });
                    queryClient.setQueryData(["NotificationUR"], (prev) => (prev || 0) + 1);
                }

                // Play sound and show toast
                playNotificationSound();
                toast.success(notification.message);
            });

            // Subscribe to token refresh events for auto-reconnection
            unsubscribeTokenRefresh = onTokenRefreshed((newToken) => {
                console.log("[SignalR] Token refreshed, reconnecting with new token...");
                dispatch(reconnectWithNewToken({ token: newToken, queryClient, t }));
            });

            // Start the connection
            await connection.start();
            console.log("[SignalR] Connection started successfully");
            
            isInitializing = false;
            return { connected: true };
        } catch (error) {
            console.error("[SignalR] Failed to initialize connection:", error);
            isInitializing = false;
            connection = null;
            return rejectWithValue(error.message);
        }
    }
);

export const reconnectWithNewToken = createAsyncThunk(
    'signalr/reconnectWithNewToken',
    async ({ token, queryClient, t }, { dispatch, rejectWithValue }) => {
        try {
            console.log("[SignalR] Stopping current connection for token refresh...");

            if (connection) {
                await connection.stop();
                connection = null;
            }

            // Small delay to ensure clean disconnect
            await new Promise(resolve => setTimeout(resolve, 500));

            // Reinitialize with new token
            const result = await dispatch(initializeConnection({ token, queryClient, t }));

            if (result.error) {
                return rejectWithValue(result.error);
            }

            console.log("[SignalR] Reconnected with new token successfully");
            return { reconnected: true };
        } catch (error) {
            console.error("[SignalR] Failed to reconnect with new token:", error);
            return rejectWithValue(error.message);
        }
    }
);

export const startConnection = createAsyncThunk(
    'signalr/startConnection',
    async (_, { rejectWithValue }) => {
        try {
            if (!connection) {
                return rejectWithValue("Connection not initialized");
            }
            console.log("[SignalR] Starting connection...");
            await connection.start();
            console.log("[SignalR] Connection started successfully");
            return { connected: true };
        } catch (error) {
            console.error("[SignalR] Failed to start connection:", error.message);
            return rejectWithValue(error.message);
        }
    }
);

export const stopConnection = createAsyncThunk(
    'signalr/stopConnection',
    async (_, { dispatch }) => {
        try {
            if (connection) {
                await connection.stop();
                connection = null;
            }
            if (unsubscribeTokenRefresh) {
                unsubscribeTokenRefresh();
                unsubscribeTokenRefresh = null;
            }
            dispatch(resetConnection());
            console.log("[SignalR] Connection stopped");
        } catch (error) {
            console.error("[SignalR] Error stopping connection:", error);
        }
    }
);

export const getConnection = () => connection;
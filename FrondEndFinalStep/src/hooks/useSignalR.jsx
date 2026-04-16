import { useSelector } from "react-redux";
import { getConnection } from "../store/SingLRActions";

/**
 * Custom hook to access SignalR connection state and status
 * @returns {Object} Object containing:
 *  - connection: The HubConnection instance (null if not initialized)
 *  - status: Connection status ('disconnected' | 'connecting' | 'connected' | 'reconnecting')
 *  - error: Connection error message or null
 *  - isConnected: Boolean indicating if connection is established
 *  - reconnectAttempts: Number of reconnection attempts
 *  - lastNotification: Last notification received via SignalR
 */
export const useSignalR = () => {
    const signalrState = useSelector(state => state.signalR);
    const connection = getConnection();

    return {
        connection,
        status: signalrState?.status || 'disconnected',
        error: signalrState?.error || null,
        isConnected: signalrState?.status === 'connected',
        reconnectAttempts: signalrState?.reconnectAttempts || 0,
        lastNotification: signalrState?.lastNotification || null
    };
};

export default useSignalR;

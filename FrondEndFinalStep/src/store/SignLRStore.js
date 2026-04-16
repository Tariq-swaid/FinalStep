// features/signalr/signalrSlice.js
import { createSlice } from '@reduxjs/toolkit';
import {
    initializeConnection,
    startConnection,
    stopConnection,
    reconnectWithNewToken
} from './SingLRActions'

const initialState = {
    connection: null,
    status: 'disconnected', // 'disconnected' | 'connecting' | 'connected' | 'reconnecting'
    error: null,
    reconnectAttempts: 0,
    lastNotification: null // Store last received notification for reactive components
};



const signalrSlice = createSlice({
    name: 'signalr',
    initialState,
    reducers: {
        resetConnection: (state) => {
            if (state.connection) {
                state.connection.stop();
            }
            return initialState;
        },
        addNotification: (state, action) => {
            state.lastNotification = action.payload;
        },
        clearLastNotification: (state) => {
            state.lastNotification = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(initializeConnection.pending, (state) => {
                state.status = 'connecting';
                state.error = null;
            })
            .addCase(initializeConnection.fulfilled, (state) => {
                state.status = 'connected';
                state.reconnectAttempts = 0;
            })
            .addCase(initializeConnection.rejected, (state, action) => {
                state.status = 'disconnected';
                state.error = action.payload;

            })
            .addCase(startConnection.pending, (state) => {
                state.status = 'connecting';
                state.error = null;
            })
            .addCase(startConnection.rejected, (state, action) => {
                state.status = 'disconnected';
                state.error = action.payload;
                state.reconnectAttempts += 1;

            })
            .addCase(startConnection.fulfilled, (state) => {
                state.status = 'connected';
                state.error = null;
                state.reconnectAttempts = 0;
            })
            .addCase(stopConnection.fulfilled, (state) => {
                state.status = 'disconnected';
                state.error = null;
                state.reconnectAttempts = 0;
            })
            .addCase(reconnectWithNewToken.pending, (state) => {
                state.status = 'reconnecting';
                state.error = null;
            })
            .addCase(reconnectWithNewToken.fulfilled, (state) => {
                state.status = 'connected';
                state.error = null;
                state.reconnectAttempts = 0;
            })
            .addCase(reconnectWithNewToken.rejected, (state, action) => {
                state.status = 'disconnected';
                state.error = action.payload;
                state.reconnectAttempts += 1;
            });
    }
});
export const { resetConnection, addNotification, clearLastNotification } = signalrSlice.actions;
export default signalrSlice.reducer;
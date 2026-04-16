import { TokenApi } from './api/ApiClint';
import apiEndpoint from './api/apiEndpoints';

export const ChatbotService = {
    // Send message to conversation
    Ask: async (queryText, conversationId, culture = 'en') => {
        try {
            const response = await TokenApi.post(apiEndpoint.Chatbot.Ask, {
                queryText,
                conversationId,
                culture,
            });
            return response.data;
        } catch (err) {
            if (err.response) throw err.response.data;
            else throw err.message;
        }
    },

    // Get all conversations (list view - no full history)
    GetConversations: async () => {
        try {
            const response = await TokenApi.get(apiEndpoint.Chatbot.GetConversations);
            return response.data;
        } catch (err) {
            if (err.response) throw err.response.data;
            else throw err.message;
        }
    },

    // Lazy-load conversation history (full messages)
    GetConversationHistory: async (conversationId) => {
        try {
            const response = await TokenApi.get(apiEndpoint.Chatbot.GetConversationHistory(conversationId));
            return response.data;
        } catch (err) {
            if (err.response) throw err.response.data;
            else throw err.message;
        }
    },

    // Create new conversation
    CreateConversation: async () => {
        try {
            const response = await TokenApi.post(apiEndpoint.Chatbot.CreateConversation);
            return response.data;
        } catch (err) {
            if (err.response) throw err.response.data;
            else throw err.message;
        }
    },

    // Delete conversation
    DeleteConversation: async (conversationId) => {
        try {
            const response = await TokenApi.delete(apiEndpoint.Chatbot.DeleteConversation(conversationId));
            return response.data;
        } catch (err) {
            if (err.response) throw err.response.data;
            else throw err.message;
        }
    },
};

export default ChatbotService;

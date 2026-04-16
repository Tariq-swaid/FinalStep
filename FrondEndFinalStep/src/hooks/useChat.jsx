import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ChatbotService } from "../services";
import { useSelector } from "react-redux";
import useLanguage from "./useLanguage";

export const useChat = () => {
  const { t, language } = useLanguage();
  const token = useSelector((state) => state.auth.token);
  const queryClient = useQueryClient();

  // State for messages and loading (NOT conversation ID - let components manage that)
  const [messages, setMessages] = useState([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  // Query: Get all conversations (with caching)
  const { data: conversationsList, isLoading: isLoadingConversations } = useQuery({
    queryKey: ["conversations"],
    queryFn: () => ChatbotService.GetConversations(),
    enabled: !!token,
    staleTime: 5 * 60 * 1000, // 5 minutes
    select: (data) => data.conversations || [],
  });

  // Mutation: Send message to conversation
  const sendMessageMutation = useMutation({
    mutationFn: ({ message, conversationId }) =>
      ChatbotService.Ask(message, conversationId, language),
    onMutate: async ({ message }) => {
      // Optimistic update: add user message
      const userMessage = {
        id: Date.now().toString(),
        role: "User",
        content: message,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, userMessage]);
      setIsTyping(true);
    },
    onSuccess: (response) => {
      // Add bot response (normalize responseText to content)
      const botMessage = {
        id: response.messageId || Date.now().toString(),
        role: "Assistant",
        content: response.responseText || "",
        createdAt: response.timestamp || new Date().toISOString(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
      // Return response so components can capture conversationId from first message
      return response;
    },
    onError: () => {
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: t("errors.chatError") || "عذراً، واجهت خطأ. يرجى المحاولة مرة أخرى.",
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
      setIsTyping(false);
    },
  });

  // Mutation: Create new conversation
  const createConversationMutation = useMutation({
    mutationFn: () => ChatbotService.CreateConversation(),
    onSuccess: () => {
      // Invalidate conversations list to refetch
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
      // Clear messages and let component handle setting new conversation ID
      setMessages([]);
      setIsTyping(false);
    },
    onError: () => {
      console.error("Failed to create conversation");
    },
  });

  // Mutation: Delete conversation
  const deleteConversationMutation = useMutation({
    mutationFn: (conversationId) => ChatbotService.DeleteConversation(conversationId),
    onSuccess: () => {
      // Invalidate conversations list to refetch
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
    onError: () => {
      console.error("Failed to delete conversation");
    },
  });

  // Load conversation history (lazy-load)
  const loadConversationHistory = async (conversationId) => {
    setIsLoadingHistory(true);
    try {
      const history = await ChatbotService.GetConversationHistory(conversationId);
      // Normalize API response: ensure messages have proper structure
      const normalizedMessages = (history.messages || []).map((msg) => ({
        id: msg.id || Date.now().toString(),
        role: msg.role || "user",
        content: msg.content || "",
        createdAt: msg.createdAt || new Date().toISOString(),
      }));
      setMessages(normalizedMessages);
      setIsLoadingHistory(false);
      return normalizedMessages;
    } catch (err) {
      console.error("Failed to load conversation history:", err);
      setIsLoadingHistory(false);
    }
  };

  // Public methods
  const sendMessage = async (message, conversationId) => {
    return sendMessageMutation.mutateAsync({ message, conversationId });
  };

  const createNewConversation = () => {
    return createConversationMutation.mutateAsync();
  };

  const deleteConversation = (conversationId) => {
    deleteConversationMutation.mutate(conversationId);
  };

  const selectConversation = (conversationId) => {
    loadConversationHistory(conversationId);
  };

  const clearMessages = () => {
    setMessages([]);
  };

  const isLoading =
    sendMessageMutation.isPending ||
    createConversationMutation.isPending ||
    deleteConversationMutation.isPending ||
    isLoadingConversations ||
    isLoadingHistory;

  return {
    // Conversations
    conversationsList,
    isLoadingConversations,

    // Messages
    messages,
    isTyping,
    isLoadingHistory,

    // Methods (note: conversationId now passed by component)
    sendMessage,
    createNewConversation,
    deleteConversation,
    selectConversation,
    clearMessages,

    // State
    isLoading,

    // Mutations for component control
    sendMessageMutation,
    createConversationMutation,
    deleteConversationMutation,
  };
};

export default useChat;

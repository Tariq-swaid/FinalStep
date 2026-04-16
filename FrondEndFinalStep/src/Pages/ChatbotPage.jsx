import React, { useRef, useEffect, useState } from "react";
import { useChat } from "../hooks/useChat";
import { ConversationSidebar } from "../components/ChatBot/ConversationSidebar";
import { ChatMessage } from "../components/Chat/ChatMessage";
import { ChatInput } from "../components/Chat/ChatInput";
import { TypingIndicator } from "../components/Chat/TypingIndicator";
import useLanguage from "../hooks/useLanguage";
import "../assets/styles/Pages/ChatbotPage.css";

export const ChatbotPage = () => {
  // ChatbotPage manages its own currentConversationId - independent from ChatFlyout
  const [currentConversationId, setCurrentConversationId] = useState(null);

  const {
    messages,
    isTyping,
    isLoadingHistory,
    conversationsList,
    isLoading,
    sendMessage,
    createNewConversation,
    deleteConversation,
    selectConversation,
  } = useChat();

  const { t, isRTL } = useLanguage();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    // Only scroll to bottom if there are messages or typing indicator is shown
    if (messages.length > 0 || isTyping) {
      scrollToBottom();
    }
  }, [messages, isTyping]);

  // Initialize with first conversation or create new one
  useEffect(() => {
    if (
      conversationsList &&
      conversationsList.length > 0 &&
      !currentConversationId
    ) {
      setCurrentConversationId(conversationsList[0].conversationId);
      selectConversation(conversationsList[0].conversationId);
    }
  }, [conversationsList]);

  const handleSendMessage = async (message) => {
    if (message.trim() && currentConversationId) {
      await sendMessage(message, currentConversationId);
    }
  };

  const handleSelectConversation = (conversationId) => {
    setCurrentConversationId(conversationId);
    selectConversation(conversationId);
  };

  const handleCreateNewConversation = async () => {
    const response = await createNewConversation();
    if (response?.conversationId) {
      setCurrentConversationId(response.conversationId);
    }
  };

  const handleDeleteConversation = (conversationId) => {
    deleteConversation(conversationId);
    // Clear current conversation if deleted
    if (currentConversationId === conversationId) {
      setCurrentConversationId(null);
    }
  };

  return (
    <div className={`chatbot-page ${isRTL ? "rtl" : "ltr"}`}>
      {/* Sidebar */}
      <ConversationSidebar
        conversations={conversationsList}
        currentConversationId={currentConversationId}
        onSelectConversation={handleSelectConversation}
        onCreateConversation={handleCreateNewConversation}
        onDeleteConversation={handleDeleteConversation}
        isLoading={isLoading}
      />

      {/* Main Chat Area */}
      <div className="chatbot-main">
        {/* Header */}
        <div className="chatbot-header">
          <div>
            <h1>{t("chatbot.title") || "AI Chatbot"}</h1>
            <p className="subtitle">
              {t("chatbot.subtitle") || "Chat with AI Assistant"}
            </p>
          </div>
        </div>

        {/* Messages Area */}
        <div className="chatbot-messages">
          {!currentConversationId ? (
            <div className="no-conversation">
              <div className="empty-icon">💬</div>
              <h2>
                {t("chatbot.noConversation") || "No Conversation Selected"}
              </h2>
              <p>
                {t("chatbot.selectOrCreate") ||
                  "Select a conversation or create a new one to start chatting"}
              </p>
              <button
                onClick={handleCreateNewConversation}
                className="create-btn-large"
                disabled={isLoading}
              >
                {t("chatbot.newConversation") || "Create New Conversation"}
              </button>
            </div>
          ) : isLoadingHistory ? (
            <div className="loading-history">
              <p>{t("chatbot.loadingHistory") || "Loading conversation..."}</p>
            </div>
          ) : messages.length === 0 ? (
            <div className="empty-messages">
              <div className="empty-icon">✨</div>
              <h2>
                {t("chatbot.startConversation") || "Start a Conversation"}
              </h2>
              <p>
                {t("chatbot.startMessage") ||
                  "Ask me anything! I am here to help."}
              </p>
            </div>
          ) : (
            <>
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isTyping && <TypingIndicator />}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        {currentConversationId && (
          <ChatInput
            onSendMessage={handleSendMessage}
            disabled={isLoading || isLoadingHistory}
          />
        )}
      </div>
    </div>
  );
};

export default ChatbotPage;

import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { TypingIndicator } from './TypingIndicator';
import { useChat } from '../../hooks/useChat';
import useLanguage from '../../hooks/useLanguage';


export const ChatFlyout = ({ isOpen, onClose }) => {
    const navigate = useNavigate();
    // ChatFlyout manages its own currentConversationId - never changed unless user clicks clear
    const [currentConversationId, setCurrentConversationId] = useState(null);

    const {
        messages,
        isTyping,
        sendMessage,
        clearMessages: clearHookMessages,
        isLoading,
    } = useChat();
    const messagesEndRef = useRef(null);
    const { t } = useLanguage();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    // Handle send message - pass current conversation ID (null on first message, backend creates it)
    const handleSendMessage = async (message) => {
        if (message.trim()) {
            const response = await sendMessage(message, currentConversationId);
            // Backend returns conversationId for first message (null conversationId)
            if (response?.conversationId && !currentConversationId) {
                setCurrentConversationId(response.conversationId);
            }
        }
    };

    // Clear messages - resets conversation when user clicks delete button
    const handleClearMessages = () => {
        clearHookMessages();
        setCurrentConversationId(null);
    };

    if (!isOpen) return null;

    return (
        <>
            <div
                className={`fixed bottom-0 left-0 w-full h-full bg-[var(--bg-color)] shadow-md transition-transform duration-300 z-[9999] md:w-[400px] md:h-[600px] md:bottom-8 md:left-10 md:rounded-lg border-t border-l border-r border-b border-[var(--border-color)] md:border md:border-[var(--border-color)] ${isOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
                style={{ fontFamily: "'Courier New', 'Fira Code', monospace" }}
            >
                {/* TERMINAL HEADER */}
                <div className="bg-[var(--card-bg)] text-[var(--text-color)] p-3 rounded-t-lg flex justify-between items-center border-b border-[var(--border-color)]">
                    <div>
                        <h3 className="m-0 text-sm font-bold font-mono">
                            <span style={{ color: 'var(--primary-color)' }}>&gt;</span> {t("common.appName")}
                        </h3>
                        <p className="text-xs text-[var(--text-color-secondary)] m-0">
                            <span style={{ color: 'var(--border-color)' }}>$</span> {t("chat.askAnything")}
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => navigate('/Auth/chatbot')} className="w-8 h-8 flex items-center justify-center rounded hover:bg-[var(--hover-bg)] text-[var(--text-color-secondary)] hover:text-[var(--text-color)] transition" title={t('chat.expandChat')}>
                            <OpenInNewIcon style={{ fontSize: '18px' }} />
                        </button>
                        <button onClick={handleClearMessages} className="w-8 h-8 flex items-center justify-center rounded hover:bg-[var(--hover-bg)] text-[var(--text-color-secondary)] hover:text-[var(--text-color)] transition" title={t('chat.newConversation')}>
                            <DeleteIcon style={{ fontSize: '18px' }} />
                        </button>
                        <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded hover:bg-[var(--hover-bg)] text-[var(--text-color-secondary)] hover:text-[var(--text-color)] transition" title={t('common.close')}>
                            <CloseIcon style={{ fontSize: '18px' }} />
                        </button>

                    </div>
                </div>

                {/* TERMINAL MESSAGES */}
                <div className="p-4 h-[calc(100%-200px)] overflow-y-auto flex flex-col gap-3 scrollbar-thin scrollbar-track-[var(--bg-light)] scrollbar-thumb-[var(--border-color)]" style={{ backgroundColor: 'var(--bg-color)' }}>
                    {messages.length === 0 ? (
                        <div className="empty-chat text-center flex flex-col items-center justify-center h-full gap-2">
                            <div className="text-[var(--text-color-secondary)] text-2xl">▌</div>
                            <p className="text-[var(--text-color-secondary)] text-xs m-0"><span style={{ color: 'var(--border-color)' }}>#</span> {t("chat.askAI")}</p>
                        </div>
                    ) : (
                        <>
                            {messages.map((m) => <ChatMessage key={m.id} message={m} />)}
                            {isTyping && <TypingIndicator />}
                        </>
                    )}
                    <div ref={messagesEndRef} />
                </div>
                <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />

            </div>
        </>

    );
};
export default ChatFlyout;
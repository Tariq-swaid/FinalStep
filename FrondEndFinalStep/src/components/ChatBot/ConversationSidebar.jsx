import React from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import useLanguage from '../../hooks/useLanguage';
import '../../assets/styles/Components/ConversationSidebar.css';

export const ConversationSidebar = ({
    conversations,
    currentConversationId,
    onSelectConversation,
    onCreateConversation,
    onDeleteConversation,
    isLoading,
}) => {
    const { t, language } = useLanguage();
    const isArabic = language === 'ar';

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (date.toDateString() === today.toDateString()) {
            return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } else if (date.toDateString() === yesterday.toDateString()) {
            return t('chatbot.yesterday') || 'Yesterday';
        } else {
            return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
        }
    };

    const handleDeleteClick = (e, conversationId) => {
        e.stopPropagation();
        if (
            window.confirm(
                t('chatbot.deleteConfirm') ||
                'Are you sure you want to delete this conversation?'
            )
        ) {
            onDeleteConversation(conversationId);
        }
    };

    return (
        <div className={`conversation-sidebar ${isArabic ? 'rtl' : 'ltr'}`}>
            {/* Header with Create Button */}
            <div className="sidebar-header">
                <h2>{t('chatbot.conversations') || 'Conversations'}</h2>
                <button
                    className="create-btn"
                    onClick={onCreateConversation}
                    disabled={isLoading}
                    title={t('chatbot.newConversation') || 'New Conversation'}
                >
                    <AddIcon />
                </button>
            </div>

            {/* Conversations List */}
            <div className="conversations-list">
                {conversations && conversations.length > 0 ? (
                    conversations.map((conversation) => (
                        <div
                            key={conversation.conversationId}
                            className={`conversation-item ${currentConversationId === conversation.conversationId
                                ? 'active'
                                : ''
                                }`}
                            onClick={() =>
                                onSelectConversation(conversation.conversationId)
                            }
                        >
                            <div className="conversation-content">
                                <div className="conversation-title">
                                    {conversation?.messages[0]?.content || t('chatbot.noTitle') || 'Untitled'}
                                </div>
                                <div className="conversation-date">
                                    {formatDate(conversation.createdAt || conversation.updatedAt)}
                                </div>
                            </div>
                            <button
                                className="delete-btn"
                                onClick={(e) =>
                                    handleDeleteClick(e, conversation.conversationId)
                                }
                                title={t('chatbot.delete') || 'Delete'}
                            >
                                <DeleteIcon />
                            </button>
                        </div>
                    ))
                ) : (
                    <div className="empty-state">
                        <p>
                            {isLoading
                                ? t('common.loading') || 'Loading...'
                                : t('chatbot.emptyList') ||
                                'No conversations yet. Create one to start!'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ConversationSidebar;

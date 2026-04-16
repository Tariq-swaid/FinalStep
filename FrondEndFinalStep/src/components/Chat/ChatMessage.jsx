import React from 'react';
import { useSelector } from 'react-redux';
import FinalStep from './../../assets/images/logo/logo-finalstep.jpg';
import ReactMarkdown from "react-markdown";

export const ChatMessage = ({ message }) => {
    // Support both old format (sender) and new format (role)
    const isUser = message.sender === 'user' || message.role === 'user' || message.role === "User" || message.sender === 'User';
    const userImage = useSelector(state => state?.auth?.user?.pictureUrl);

    // Handle both timestamp formats
    const getTime = () => {
        const time = message.timestamp || message.createdAt;
        if (!time) return '';
        const date = typeof time === 'string' ? new Date(time) : time;
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className={`flex gap-2 items-start ${isUser ? 'flex-row' : 'flex-row-reverse text-right'}`} style={{ fontFamily: "'Courier New', 'Fira Code', monospace" }}>
            <div className="w-8 h-8 rounded-full flex-shrink-0 overflow-hidden flex-none">
                {isUser ? (
                    <img src={userImage} className="w-8 h-8 rounded-full" />
                ) : (
                    <img src={FinalStep} className="w-8 h-8 rounded-full" />
                )}
            </div>

            <div className="flex-1">
                <div
                    className={`px-3 py-2 rounded text-sm leading-relaxed whitespace-pre-wrap break-words ${isUser
                        ? 'bg-[var(--primary-color-hover)] text-[var(--text-light)] border border-[var(--primary-color)]'
                        : 'bg-[var(--bg-light)] text-[var(--text-color)] border border-[var(--border-color)]'
                        }`}
                    style={{ fontFamily: "'Courier New', 'Fira Code', monospace" }}
                >
                    {isUser ? (
                        <>
                            <span style={{ color: 'var(--primary-color)' }}>&gt;</span> <ReactMarkdown>{message.content}</ReactMarkdown>
                        </>
                    ) : (
                        <>
                            <span style={{ color: 'var(--primary-color)' }}>$</span> <ReactMarkdown>{message.content}</ReactMarkdown>
                        </>
                    )}
                </div>
                <p className="text-xs text-[var(--text-color-secondary)] mt-1">
                    <span style={{ color: 'var(--border-color)' }}>─</span> {getTime()}
                </p>
            </div>
        </div>

    );
};
export default ChatMessage;
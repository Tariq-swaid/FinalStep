import React, { useState, useRef, useEffect } from 'react';
import useLanguage from '../../hooks/useLanguage';





export const ChatInput = ({ onSendMessage, disabled }) => {
    const [message, setMessage] = useState('');
    const textareaRef = useRef(null);
    const { t } = useLanguage();
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [message]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (message.trim() && !disabled) {
            onSendMessage(message.trim());
            setMessage('');
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="border-t border-[var(--border-color)] p-3 flex gap-2 items-end bg-[var(--bg-color)]"
            style={{ fontFamily: "'Courier New', 'Fira Code', monospace" }}
        >
            <textarea
                ref={textareaRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={t("chat.inputPlaceholder")}
                disabled={disabled}
                className="flex-1 border border-[var(--border-color)] rounded px-3 py-2 resize-none text-sm leading-relaxed max-h-[120px] bg-[var(--bg-color)] text-[var(--text-color)] placeholder-[var(--text-color-secondary)] focus:border-[var(--primary-color)] focus:outline-none focus:ring-1 focus:ring-[var(--primary-color)]"
                style={{ fontFamily: "'Courier New', 'Fira Code', monospace" }}
            />
            <button
                type="submit"
                disabled={!message.trim() || disabled}
                className="px-4 h-10 bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] rounded flex items-center justify-center text-xs font-mono transition-colors duration-200 hover:bg-[var(--btn-primary-hover)] border border-[var(--primary-color)] disabled:bg-[var(--disabled-bg)] disabled:text-[var(--text-color-secondary)] disabled:border-[var(--border-color)] disabled:cursor-not-allowed"
            >
                $ {t("chat.sendButton")}
            </button>
        </form>


    );
};
export default ChatInput;
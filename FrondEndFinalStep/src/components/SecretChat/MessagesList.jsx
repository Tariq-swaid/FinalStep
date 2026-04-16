import React, { useEffect, useRef } from 'react';
import Message from './Message';

const MessagesList = ({ messages }) => {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    return (
        <div className="fallback-messages-area">
            {messages.map((msg, index) => (
                <Message
                    key={index}
                    sender={msg.sender}
                    type={msg.type}
                    text={msg.text}
                />
            ))}
            <div ref={messagesEndRef} />
        </div>
    );
};

export default MessagesList;

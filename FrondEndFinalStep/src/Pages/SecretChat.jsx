import React, { useState, useEffect } from 'react';
import { ChatHeader, MessagesList, InputFooter } from '../components/SecretChat';
import { chatScript } from '../utils/SecretChatScript';
import './../assets/styles/Pages/SecretChat.css';

const SecretChatPage = () => {
    const [displayedMessages, setDisplayedMessages] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [nextUserTyping, setNextUserTyping] = useState(null);

    useEffect(() => {
        const addMessage = () => {
            if (currentIndex >= chatScript.length) {
                setNextUserTyping(null);
                return;
            }

            const msgData = chatScript[currentIndex];

            // Add the current message to display
            setDisplayedMessages(prev => [...prev, msgData]);

            // Update next user typing indicator
            const nextIndex = currentIndex + 1;
            if (nextIndex < chatScript.length) {
                const nextUser = chatScript[nextIndex].sender.split(' ')[0];
                setNextUserTyping(nextUser);
            } else {
                setNextUserTyping(null);
            }

            // Calculate read time
            let readTime = 3000 + (msgData.text.length * 40);

            // Extra dramatic pause for errors and restarts
            if (msgData.text.includes("Error") || msgData.text.includes("Restart")) {
                readTime += 1500;
            }

            // Schedule next message
            const timeoutId = setTimeout(() => {
                setCurrentIndex(nextIndex);
            }, readTime);

            return () => clearTimeout(timeoutId);
        };

        if (currentIndex < chatScript.length) {
            addMessage();
        }
    }, [currentIndex]);

    return (
        <div className="fallback-page-wrapper">
            <div className="fallback-chat-container">
                <ChatHeader />
                <MessagesList messages={displayedMessages} />
                <InputFooter nextUserTyping={nextUserTyping} />
            </div>
        </div>
    );
};

export default SecretChatPage;
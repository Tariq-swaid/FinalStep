import React from 'react';

const Message = ({ sender, type, text }) => {
    const getMessageClass = () => {
        switch (type) {
            case 'backend':
                return 'fallback-msg-backend';
            case 'flutter':
                return 'fallback-msg-flutter';
            case 'front':
                return 'fallback-msg-front';
            case 'system':
                return 'fallback-msg-system';
            case 'osama':
                return 'fallback-msg-osama';
            default:
                return '';
        }
    };

    return (
        <div className={`fallback-message ${getMessageClass()}`}>
            {type !== 'system' && (
                <span className="fallback-sender-name">{sender}</span>
            )}
            <span>{text}</span>
        </div>
    );
};

export default Message;

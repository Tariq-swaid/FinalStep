import React from 'react';

const InputFooter = ({ nextUserTyping }) => {
    return (
        <div className="fallback-input-area">
            <span>🚫 ممنوع الكلام (الدكتور عيونه علينا)</span>
            {nextUserTyping && (
                <span className="fallback-typing-indicator">
                    {nextUserTyping} يكتب<span className="fallback-dots"></span>
                </span>
            )}
        </div>
    );
};

export default InputFooter;

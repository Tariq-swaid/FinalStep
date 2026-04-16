import React from "react";

const ContentHeader = ({ userName }) => {
  return (
    <header className="content-header animate-fade-in-up">
      <div>
        <h1>لوحة التحكم</h1>
        <p className="text-secondary">أهلاً بك، {userName}</p>
      </div>
      <div className="user-profile">
        <span className="user-name">{userName}</span>
        <div className="avatar">{userName.charAt(0)}</div>
      </div>
    </header>
  );
};

export default ContentHeader;

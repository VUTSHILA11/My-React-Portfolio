import React from "react";

function ResumeCard({ title, isOpen, onToggle, children }) {
  return (
    <div className="card">
      <div className="card-header">
        <span>{title}</span>
        <button onClick={onToggle}>
          {isOpen ? "-" : "+"}
        </button>
      </div>

      <div className={`card-body ${isOpen ? "open" : ""}`}>
        {children}
      </div>
    </div>
  );
}

export default ResumeCard;

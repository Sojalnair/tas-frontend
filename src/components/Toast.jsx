import React from 'react';
import './Toast.css';

const Toast = ({ message, type }) => {
  return (
    <div className={`toast toast-${type}`}>
      <span className="toast-icon">
        {type === 'success' ? '✓' : '✕'}
      </span>
      <span className="toast-message">{message}</span>
    </div>
  );
};

export default Toast;
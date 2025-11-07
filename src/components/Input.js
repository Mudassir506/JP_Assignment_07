import React from 'react';
import './Input.css';

const Input = ({ 
  type = 'text', 
  label, 
  placeholder, 
  value, 
  onChange, 
  name,
  error,
  required = false,
  disabled = false,
  ...props 
}) => {
  return (
    <div className="input-wrapper">
      {label && (
        <label className="input-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      <input
        type={type}
        name={name}
        className={`input-field ${error ? 'input-error' : ''}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        {...props}
      />
      {error && <span className="error-message">{error}</span>}
    </div>
  );
};

export default Input;


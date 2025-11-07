import React from 'react';
import './Radio.css';

const Radio = ({ 
  label, 
  checked, 
  onChange, 
  name,
  value,
  disabled = false,
  ...props 
}) => {
  return (
    <label className={`radio-container ${disabled ? 'disabled' : ''}`}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="radio-input"
        {...props}
      />
      <span className="radio-custom"></span>
      {label && <span className="radio-label">{label}</span>}
    </label>
  );
};

export default Radio;


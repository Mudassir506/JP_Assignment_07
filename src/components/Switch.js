import React from 'react';
import './Switch.css';

const Switch = ({ 
  label, 
  checked, 
  onChange, 
  name,
  disabled = false,
  ...props 
}) => {
  return (
    <label className={`switch-container ${disabled ? 'disabled' : ''}`}>
      {label && <span className="switch-label">{label}</span>}
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="switch-input"
        {...props}
      />
      <span className="switch-slider"></span>
    </label>
  );
};

export default Switch;


import React from 'react';
import './Checkbox.css';

const Checkbox = ({ 
  label, 
  checked, 
  onChange, 
  name,
  disabled = false,
  ...props 
}) => {
  return (
    <label className={`checkbox-container ${disabled ? 'disabled' : ''}`}>
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="checkbox-input"
        {...props}
      />
      <span className="checkbox-custom"></span>
      {label && <span className="checkbox-label">{label}</span>}
    </label>
  );
};

export default Checkbox;


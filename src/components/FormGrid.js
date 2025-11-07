import React from 'react';
import './FormGrid.css';

const FormGrid = ({ 
  children, 
  columns = 2,
  gap = 'medium',
  ...props 
}) => {
  return (
    <div 
      className={`form-grid form-grid-${columns} form-grid-gap-${gap}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default FormGrid;


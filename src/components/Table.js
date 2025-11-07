import React from 'react';
import './Table.css';

const Table = ({ 
  columns = [], 
  data = [], 
  striped = true,
  hoverable = true,
  bordered = false,
  ...props 
}) => {
  return (
    <div className="table-container">
      <table 
        className={`table ${striped ? 'table-striped' : ''} ${hoverable ? 'table-hoverable' : ''} ${bordered ? 'table-bordered' : ''}`}
        {...props}
      >
        <thead className="table-header">
          <tr>
            {columns.map((column, index) => (
              <th key={index} className="table-header-cell">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="table-body">
          {data.length > 0 ? (
            data.map((row, rowIndex) => (
              <tr key={rowIndex} className="table-row">
                {columns.map((column, colIndex) => (
                  <td key={colIndex} className="table-cell">
                    {column.render ? column.render(row[column.key], row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="table-empty">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;


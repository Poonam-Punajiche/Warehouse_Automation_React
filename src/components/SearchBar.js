import React from 'react';

export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <input
      className="search"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Search robots"
    />
  );
}
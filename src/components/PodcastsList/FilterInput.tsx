import React from 'react';
import './FilterInput.css';

function FilterInput({ searchTerm, setSearchTerm }: { searchTerm: string; setSearchTerm: (term: string) => void }) {
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  return (
    <div className="filter-input-container">
      <input
        type="text"
        placeholder="Filter podcasts..."
        value={searchTerm}
        onChange={handleSearchChange}
        className="filter-input"
      />
    </div>
  );
}

export default FilterInput;